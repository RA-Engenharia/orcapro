/*RA:e97c160e7cfb95da070d1954ee3ae0ad:28b2d711a19a4f1d90870fd9e92e655b*/
(function (a) {
"use strict";
var b = {
calc: { casas: 2, casasUhc: 1, afasta: 1, noMinW: 40, noMaxW: 45 },
gapUn: 30, offCota: 6,
escalas: [20, 25, 50, 75, 100, 125, 150, 200, 250, 300], formatosAuto: ["A3", "A2", "A1", "A0"], escalaAlvo: 100, escalaPlantaMin: 100,
titulo: 22, folgaFolha: 6,
tituloVista: { kPapelMin: 0.55, r: 6.5, hNome: 8.5, hEsc: 5.6, folgaNome: 3.4, sobeNome: 1.3, desceEsc: 1.5, recuoEsc: 2.1, linhaMm: 0.09, kMin: 0.3, kCelula: 0.42, quebraNota: true, entrelinhaNota: 1.2 },
chamadaFaixaM: 2.4,
marcaCh: { cor: "#7f7f7f", mm: 0.17, raio: 2.5, traco: "4.9 1.2 0.5 1.2 0.5 1.2", r: 6, hNum: 4.25, hFolha: 2.86, afasta: 5, linhaMm: 0.09 },
balaoCol: { r: 6.2, h: 3.5, folgaTxt: 0.9, minLado: 0.6, hIso: 2.2 }, balaoItem: { min: 0.95, folga: 0.4 },
tiqueCota: { mm: 0.25, diag: 2.1 }, delimCota: { dentro: 2.5, fora: 1.5 },
marcaElev: { escMax: 50, r: 6, ponta: 4.2, abre: 0.8, afasta: 3, h: 2.85, linhaMm: 0.09 },
setaFluxo: { haste: 3.0, ponta: 3.0, larg: 1.0, afasta: 2.2 },
simbLeg: { titulo: "SÍMBOLOS × CONTEÚDO", cab: ["CONTEÚDO", "SÍMBOLO"], alt: { coluna: 10, seta: 6, xn: 6.5 } },
margemEsqRef: 25, dobra: { xs: [211, 341, 471, 656], faixa: 10, yDir: 297 },
rPrumada: 1.6, hLetra: 2.5, hLetraPeq: 2.1, hRotPlanta: 2.5,
pontosNoEsquema: 0.35, espacoColuna: 38, espacoColunaMin: 26, passoNivelMin: 4, bandaRes: 0.3, bandaResMax: 70, larguraCaixaEsq: 52,
stub: 9,
notaLinha: 1.42, notaEntre: 0.7, blocoEntre: 3.5, tituloQuadro: 0.62, tituloEntre: 1.31,
legLinha: 5.2, legSimbolo: 5, legTexto: 12,
legQuadro: { colSimb: 12, colSigla: 10, folga: 1.0, linhaMin: 5.0, cab: 1.9, grupo: 1.7, letraCab: 0.86, letraGrupo: 0.86, corCab: "#ffffff", corGrupo: "#ffffff" },
caixaIns: [80, 110], caixaGord: [90, 120], reserv: [150, 110],
chamadaRota: { enc: 0.15, fracoes: [0.5, 0.25, 0.75], desvios: [2, 4, 8] }, catMax: 4, erroX: 10, erroY: 20, vazioY: 30, parEx: 5, parAviso: 3,
pena: { AF: 0.35, AQ: 0.35, ES: 0.5, VE: 0.25, AP: 0.35, IN: 0.35, IND: 0.35, GAS: 0.35, simbolo: 0.25, cota: 0.13, fina: 0.18, tabela: 0.25, titulo: 0.35, moldura: 0.35, contexto: 0.13, parede: 0.25, eixo: 0.13 }, corParede: "#5b6167",
regFoto_m: 0.06,
tomConexao: 0.8,
cor: { AF: "#0080FF", AQ: "#FF0000", ES: "#008000", VE: "#808080", AP: "#8080C0", IN: "#C62828", IND: "#6D4C41", GAS: "#E9E050" },
corPeca: "#000000",
coresSis: { titulo: "CORES × TIPOS DE SISTEMA", cab: ["TIPO DE SISTEMA", "COR"], amostra: [15, 2.5], linhas: [["Água fria - Distribuição", "#0080FF"], ["Água fria - Válv. de descarga", "#FF8040"], ["Água fria - Extravasor", "#000080"],
["Água fria - Bombeamento", "#0080C0"], ["Água fria - Abastecimento", "#00FFFF"], ["Água quente - Distribuição", "#FF0000"], ["Esgoto", "#008000"], ["Esgoto - Gordura", "#808000"], ["Ventilação", "#808080"], ["Pluvial", "#8080C0"], ["Reuso", "#00FF00"], ["Irrigação", "#800040"]] },
observacoes: ["REDES DE ÁGUAS PLUVIAIS NÃO DEVEM SER LIGADAS À REDE DE ESGOTO (E VICE-VERSA);", "A LIGAÇÃO DO RAMAL PREDIAL (ESGOTO E ÁGUA FRIA) DEVE SER FEITA EXCLUSIVAMENTE PELA CONCESSIONÁRIA DE ABASTECIMENTO DE ÁGUA E ESGOTAMENTO SANITÁRIO;",
"A DECLIVIDADE MÍNIMA PARA AS REDES DE ESGOTO COM DIÂMETRO DE 40, 50 E 75 MM DEVE SER DE 2% E PARA 100 MM DEVE SER DE 1%;", "O LIVRE ACESSO AO HIDRÔMETRO PELA CONCESSIONÁRIA LOCAL DEVE SEMPRE SER RESPEITADO;"],
tracoVE: null, tracoCobertura: "4 1.5", tracoEixo: "9.6 1.6 0.4 1.6", vermelho: "#c00000",
arq: { preench: "#ffffff", contorno: "#aaaaaa", louca: "#c0c0c0", mm: 0.13 } , contornoTubo: 0.09, contornoFrac: 0.12, tuboFinoMm: 1.0,
escalasCorte: [50, 75, 100], cortePiso: 0.6, corteTopo: 0.3, faixaParede: 0.2, folgaCorte: 14, corteMinPontos: 1, corteMargemFaixa: 0.45, corteFaixaMin: 1.2,
qr: 30, qrTexto: 2.5, qrRot: "PORTAL DA OBRA",
qrParam: "amb", qrSep: ",", qrRotAmb: "abrir no 3D", qrRotJunta: " e ", avisoSemPortal: "Sem portal da obra: o QR das folhas de ambiente não foi gerado - publique a placa/portal da obra e informe o link no campo \"QR do portal da obra\".", qrRotSep: " - ", qrReticencia: "...",
seta: { c: 1.3, l: 0.45 },
cotaTrecho: { offs: [3.6, -3.6, 5.8, -5.8], minPapel: 15, folgaTexto: 4, folga: 0.5, soltaExt: 1.2 },
isoRef: { minSeta: 6, seta: 1.3, corAF: "#000000", corAQ: "#000000", alemAmb: 0.6, corParede: "#aaaaaa", penaParede: 0.18, corL: "#6f757c", penaL: 0.25, tolPrumo: 0.01, minVert: 0.15, abaixoPiso: 0.05, minIntervalo: 0.05, mesmaAltura: 0.01, afasta: 4.5, tique: 0.75, corCota: "#000000", penaCota: 0.13, texto: 2.2, folgaNumero: 1.2, vizinhaM: 0.7, sobreTubo: 12, lados: [1, -1.9, 2, -2.9, 3, -3.9, 4, 5, -5, 6, 7] },
pecaOp: 0.8,
pisoOp: 0.08,
tocoDoBalao: 6,
fotoPlanta: { abaixo: 0.8, acima: 0.15, teto: 2.6, pxMm: 12 },
simbCx: { dist: 1.7, meio: 0.9, luva: 0.6, pena: 0.25, tolNo: 0.35, arco: 1.5, alturaArco: 1.8, sigla: "CT" },
notaFolhaAmbiente: "Nas folhas de ambiente os comprimentos são medidos na rede do modelo, em metros. A peça marcada com * fica acima do recorte do isométrico: está na tabela, não no desenho.",
elev: { pena: 0.25, tolCx: 0.05, pernaMin: 0.3, mesmaPerna: 0.97, rPeca: 1.3, rFundo: 0.7, quebra: 3, sobraTopoM: 0.25, alturaMinM: 1.2, sobraFundoM: 0.15, tituloK: 0.62, titulo: "ELEVAÇÃO HID", cotaV: 9, margemV: 3, folgaH: 5, folgaTit: 1.5, minTrecho: 4, alturaTit: 9.5 },
esquema: { margem: 8, folgaChamada: 30, pena: 0.35, minRotulo: 9, no: 0.55, chamada: 16, d0: 2.2, penaChamada: 0.32, hachPasso: 1.1, alturaMin: 0.6, folgaTopo: 0.6 },
legTab: { titulo: "LEGENDA - PONTOS HIDRÁULICOS", cab: ["PEÇA DE UTILIZAÇÃO", "ABREVIATURA"], linha: 1.9, folga: 1.2, colSigla: 24, corCab: "#ffffff", corZebra: "#ffffff",
pecas: [["BS", "BACIA SANITÁRIA"], ["BCA", "BACIA SANITÁRIA COM CAIXA ACOPLADA"], ["LV", "LAVATÓRIO"], ["MLR", "MÁQUINA DE LAVAR ROUPAS"], ["MLL", "MÁQUINA DE LAVAR LOUÇAS"],
["CH", "CHUVEIRO"], ["MIST", "MISTURADOR DE EMBUTIR"], ["DC", "DUCHA HIGIÊNICA"], ["PIA", "PIA"], ["TANQUE", "TANQUE"], ["MIC", "MICTÓRIO"], ["BI", "BIDÊ"], ["BH", "BANHEIRA DE HIDROMASSAGEM"], ["BEB", "BEBEDOURO"], ["TL", "TORNEIRA DE LIMPEZA"], ["TJ", "TORNEIRA DE JARDIM"],
["VD", "VÁLVULA DE DESCARGA"], ["RP", "REGISTRO DE PRESSÃO"], ["RG", "REGISTRO DE GAVETA"], ["RE", "REGISTRO DE ESFERA"], ["VR", "VÁLVULA DE RETENÇÃO"],
["CS", "CAIXA SIFONADA"], ["RS", "RALO SIFONADO"], ["RSE", "RALO SECO"], ["RL", "RALO LINEAR"]],
acess: { registro_gaveta: "RG", registro_esfera: "RE", registro_pressao: "RP", valvula_retencao: "VR" } },
quadro: { linha: 7, icone: 5.5, grupo: 8, col: [11, 16, 0, 22, 12, 20], gap: 12, cab: 8, corCab: "#ffffff", corGrupo: "#ffffff", corZebra: "#ffffff", letra: 2.6, letraMin: 2.5, folgaLarg: 1.04, pad: 3, descMax: 160, itemMin: 9, pecaFolga: 3.5 },
compacta: { notasFolhas: 4, pavMax: 1, ambMax: 2, foraAmbMinM: 3, esqLargMin: 110, esqFolga: 36, esqAltMin: 120, esqKvMin: 20, detLarg: 125, gapMin: 10, gapMax: 40 },
enche: { ligado: true, escalas: [100, 75, 50, 25, 20, 10, 5], acimaDaPlanta: 2, passos: [1.8, 1.65, 1.5, 1.35, 1.25, 1.15, 1.08], kMax: 1.8, kMin: 1.08, penaMax: 0.8, vaoMax: 70, foraMutante: false , tol: 1.5, celDet: 115, ocupJunta: 0.55, sobraCresce: 0.45, refazW: [0.5, 0.65, 0.8], refazH: 0.6, ganhoIso: 1.4, miudo: 0.1, ganhoLivre: 1.05 },
detalhe: { hmMin: [185, 230], linhas: 2, colunas: 3, largReal: 236, linhaMin: 130, fotoMin: 15, notasLarg: 160, regCol: 88, regAlt: 72 }, barMax: 4, chamadaPlanta: 1.8,
passos: { inicio: 0.02, preparo: 0.25, fim: 0.92 },
loucaSimbolica: true, conexaoCorSistema: true, conexaoTom: [1.35, 0.55],
loucaSimb: { lados: 40, ladosCanto: 6, canto: 0.12, cantoReto: 0.04, ralo: 0.06, raloMin: 0.015, caixaBacia: 0.3, espelhoBacia: 0.14, caixaLarg: 0.86, sobreCaixa: 0.04,
abertura: 0.62, aberturaDesloc: 0.04, concha: 0.72, cubaCentro: 0.58, cubaLarg: 0.72, cubaProf: 0.58, torneira: 0.13, aba: 0.1, abaBanheira: 0.09, cubaPia: 0.5, raloPos: 0.55,
frisos: 4, frisoFaixa: 0.45, crivoMin: 0.06 },
vinco: 40, quant: 10000, ladosCirc: 16, folgaVista: 4, folgaRotulos: 20, entreVistas: 10, corteFracW: 0.62, corteFracH: 0.55, folgaRotulo: 0.9,
folgaAmb: 0.12, recuoFrente: 0.01, ambFolga: 1.0, ambTol: 0.06,
ambFolgaBim: 0.5, ambMeiaParede: 0.08, ambPontaM: 0.5,
ambExterno: { areaM2: 40, nivelM: 0.6 },
ladoParede: { dentroM: 0.06, passoM: 0.05, minM: 0.25, juntaM: 0.5, donoM: 0.6, noM: 0.05, embutidoM: 0.02 },
amp: { folga: 0.5, borda: 0.35, fracMax: 0.35, minLado: 1.5, escalasChave: [100, 125, 150, 200, 250, 300, 400, 500], fracW: 0.42, fracH: 0.5, corChave: "#c0392b", preenchChave: "#c9cdd2" }, aciCinza: 8, letraDxf: 0.7,
limpeza: { tuboMinM: 0.5, plantaTuboMinM: 1.0, tolLadoParede: 0.02 },
tuboPe: { sobraM: 0.3, minM: 0.1, paredeM: 0.35, shaftM: 0.6, noM: 0.05, vaoM: 0.35 },
auto: { ocupMin: 0.25, ocupJunta: 0.6, ocupVazia: 0.05, mosaicoMax: 6, ocultoMax: 0.30, passo: 0.1, maxAmostras: 40, noRaio: 0.15, pesoLouca: 0.5, faixaParede: 0.35, acimaPiso: 0.05, pesoFrente: 2, empate: 0.005, ordem: ["SE", "SO", "NE", "NO"], recorteCasaMax: 0.65, gap: 8, tituloCel: 7, kCelulaMin: 14, kParMin: 9, quadroLinhaMin: 5.5 },
conferir: { erroCalc: "ERRO DE CÁLCULO PENDENTE", auditoria: "AUDITORIA: " },
duasParedes: { paralela: 0.02, passo: 0.1, tubo: 0.25, vao: 0.25, louca: 0.6, pesoLouca: 0.2, minTubo: 0.5 },
perspFundo: 0.3, perspTopo: 0.25, perspTerminal: 1.5, perspBuscaParede: 3, perspBuscaDentro: 0.4, perspCobreParede: 0.3, perspAlturaMinParede: 1.5, perspOd: 1.3, perspFrente: 0.001, perspPeca: 0.06, perspLegenda: 30, perspMargem: 6, perspKMax: 90,
cfTolInc: 0.25, cfDedup: 1.0, cfTolCaixa: 0.015,
escalaTela: 50,
tolVista: 0.05,
perspGrade: 5, fov3d: 50, minContorno: 3, iso3d: [0.55, 0.5, 0.55], perspAlfa: 0.35, perspAlfaLouca: 0.5, perspAltura: 2.8, perspAlturaMax: 3.2, perspMin: 0.3, perspVertMin: 0.4, perspD0: 1.2, perspNivel: 1.4,
isos: { formato: "A0", formatos: ["A0", "A1"], colunas: 4, linhas: 4, geral: 2, gap: 8, faixa: 14, circulo: 4.6, margem: 3, kMax: 140, alcance: 1.5, caixaMeia: 1.0, fracTitulo: 0.92, penaTitulo: 0.16 }, reserv: { acimaPiso: 2.1, escJunta: 25, rotProj: "PROJ. ", corProj: "#8a9096", escalas: [25, 50, 100], barAlcance: 3.0, alcances: [3.0, 2.0, 1.2, 0.6, 0.45], folga: 0.3, margemParede: 0.2, quebraPos: 0.25, alcance: 2.5, epsRaio: 1e-9, tolPav: 0.05, tolTubo: 0.3, folgaFoto: 0.15, altFoto: 1.0, pad: 14, minPoli: 3, cotaOff: 8, cotaPasso: 2, cotaPassos: 10, cotaLivre: 2.5, cordas: 24, fracTit: 0.76, fracEsc: 1.3, folgaTit: 2.6, padraoEsq: [1.0, 1.0], escalaMax: 100, barMargem: 0.5, tolConector: 0.15, colPasso: 16, colPassoMin: 9, colDesce: 9, barDesce: 5, boiaRaio: 1.4, ladoBoia: 5, regRaio: 1.6, limiteRotulo: 18,
apoioMax: 30, laje: 3, alaje: 6, parede: 1.6, tampa: 1.6, topoFolga: 3, nivel: 0.75, beiral: 1, respiro: 2, stub: 6, colet: 4, entreTxt: 3, cotaTxt: 6, cotaFolga: 8, extIni: 1, extFim: 1.5, extFolgaTxt: 1.2, quebra: 1.2, alimFrac: 0.1, consFrac: 0.12, extrFrac: 0.2, limpFrac: 0.12, entre: 12,
rotSemLig: "SEM LIGAÇÃO", rotInter: "INTERLIGAÇÃO COM ", rotInterJunta: " E ", interDesce: 1.6, rotAlim: "AF-ALIMENTAÇÃO", rotCons: "AF-CONSUMO", rotExtr: "EXTRAVASOR E LIMPEZA", rotApoiada: "BASE APOIADA NA LAJE", rotDesce: "DESCEM ATÉ A SAÍDA LIVRE", parte: { alim: "alimentacao", cons: "saida", extr: "extravasor", limp: "limpeza" },
reAlim: /^entrada|alimenta/i, reCons: /^sa[ií]da|consumo/i, reExtr: /extrav/i, reLimp: /limp/i }
};
var c = {
sis: ["pisc_succao", "pisc_retorno", "pisc_hidro", "pisc_aquec", "pisc_dreno", "pisc_reposicao"],
cor: { pisc_succao: "#C2185B", pisc_retorno: "#E65100", pisc_hidro: "#455A64", pisc_aquec: "#F06292", pisc_dreno: "#827717", pisc_reposicao: "#00695C" },
sigla: { pisc_succao: "SUC", pisc_retorno: "RET", pisc_hidro: "HM", pisc_aquec: "AQP", pisc_dreno: "DRN", pisc_reposicao: "REP" },
nome: { pisc_succao: "Sucção (ralo de fundo, coadeira, aspiração)", pisc_retorno: "Recalque e retorno (bomba, filtro, retornos)", pisc_hidro: "Hidromassagem", pisc_aquec: "Aquecimento", pisc_dreno: "Descarte e drenagem", pisc_reposicao: "Reposição de água" },
camada: { pisc_succao: "HID-PSC-SUC-TUBO", pisc_retorno: "HID-PSC-RET-TUBO", pisc_hidro: "HID-PSC-HM-TUBO", pisc_aquec: "HID-PSC-AQP-TUBO", pisc_dreno: "HID-PSC-DRN-TUBO", pisc_reposicao: "HID-PSC-REP-TUBO" },
fam: { "hid-pisc-filtro": ["FT", "Filtro"], "hid-pisc-bomba": ["MB", "Motobomba"], "hid-pisc-bomba-hidro": ["MH", "Motobomba da hidromassagem"], "hid-pisc-bomba-aquec": ["MQ", "Motobomba do aquecimento"],
"hid-pisc-casa-maquinas": ["CM", "Casa de máquinas"], "hid-pisc-skimmer": ["CO", "Coadeira (skimmer)"], "hid-pisc-ralo": ["RF", "Ralo de fundo"], "hid-pisc-registro": ["RE", "Registro de esfera"],
"hid-pisc-derivacao": ["DV", "Derivação do aquecimento"], "hid-pisc-caixa-descarte": ["CD", "Caixa do descarte"], "hid-pisc-caixa-descarte-esgoto": ["CD", "Caixa do descarte"], "hid-pisc-poco-drenagem": ["PD", "Poço de drenagem"],
"hid-pisc-reposicao": ["BR", "Bica de reposição"], "hid-pisc-retorno": ["RT", "Retorno"], "hid-pisc-aspiracao": ["AS", "Aspiração"], "hid-pisc-succao-hidro": ["SH", "Sucção da hidro"], "hid-pisc-hidro": ["HI", "Bocal de hidromassagem"],
"hid-pisc-refletor": ["IL", "Refletor"], "hid-pisc-quadro": ["QC", "Quadro de comando"], "hid-pisc-bomba-calor": ["BC", "Bomba de calor"], "hid-pisc-coletor": ["CS", "Coletor solar"], "hid-pisc-emergencia": ["BE", "Botão de emergência"], "hid-pisc-acionador": ["AC", "Acionador pneumático"] },
ang: 30, minRot: 0.4, margem: 24, margemX: 34, kMax: 120, linhaLeg: 5, folgaLeg: 8, vistaDir: [0.5774, 0.5774, 0.5774], tolNo: 0.02, tolParalelo: 0.02, rConexao: 0.5, caixaConexao: 0.7, alfaAgua: 0.3, corAgua: "#039BE5", corFundo: "#5f6b73",
extraMin: 1, extraDist: 3, margemCasa: 0.3, densoFam: 5, densoTubo: 10, painelW: 0.30, painelH: 0.50, painelMg: 10, kMaxDet: 160, agrupaMm: 14
};
function d(Ji, Ki) {
if (a[Ji]) return a[Ji];
if (typeof require === "function") { try { return require(Ki); } catch (Li) { } }
return null;
}
function e() { return d("Prancha", "./prancha.js"); }
function f() { return d("AcoPranchas", "./acopranchas.js"); }
function g() { return d("HidIsometrico", "./hidisometrico.js"); }
function h() { return d("HidPerfil", "./hidperfil.js"); }
function i() { return d("HidPranchasAnalista", "./hidpranchasanalista.js"); }
function j() { return { larg: L, detReal: tf(), perfil: h, ferr: uf, quebrar: function (Ji, Ki, Li) { return f().quebrar(Ji, Ki, Li); }, h: 2.5, titulo: b.titulo, enche: b.enche.ligado ? b.enche : null, afastar: g().afastar, desenhar: aa }; }
function k(Ji, Ki, Li) { try { var Mi = d("HidPrumadas", "./hidprumadas.js"); if (Mi && Mi.aplicarNomes) Mi.aplicarNomes(Ji && Ji.estado, Ki, Li); } catch (Ni) { } }
function l(Ji, Ki) { var Li = Ji && Ji.faixas && Ji.faixas[Ki], Mi = Li && d("HidPrumadas", "./hidprumadas.js"); return Mi && Mi.textoFaixas ? Mi.textoFaixas(Li) : null; }
function m(Ji) { return !!(Ji && Ji.faixas && Object.keys(Ji.faixas).length); }
function n() { return d("BimInst", "./biminst.js"); }
function o() { return d("HidCatalogo", "./hidcatalogo.js"); }
function p() { return d("HidMemorial", "./hidmemorial.js") || {}; }
function q(Ji, Ki, Li) {
var Mi = Ki && Ki.dn != null ? Ki.dn : Ji.dn, Ni = t();
if (Mi == null) return "DN a confirmar";
return Ni ? Ni.rotuloTrecho({ sistema: Ji.sistema, dn: Mi, vertical: Li !== false }) : "DN " + Mi;
}
function r(Ji, Ki, Li) {
var Mi = d("HidPressaoCores", "./hidpressaocores.js"), Ni = (Ji && Ji.sistemas) || {}, Oi = { pontos: {}, regs: {}, redeMin: null, estMax: null }, Pi = false; if (!Mi || !Mi.mapa) return null;
["agua_fria", "agua_quente"].forEach(function (Qi) {
if (!Ni[Qi] || !D(Ni[Qi].pontos).length) return; var Ri = null; try { Ri = Mi.mapa(Ni[Qi], Ki.estado, Ki.avaliarFam, Li); } catch (Si) { Ri = null; } if (!Ri) return; Pi = true;
D(Ri.pontos).forEach(function (Si) { Oi.pontos[Qi + "|" + Si.famInst] = { pmin: Si.pmin, pmax: Si.pmax, cor: Si.cor }; });
Object.keys(Ri.trechos).forEach(function (Si) { if (!Oi.regs[Si]) Oi.regs[Si] = Ri.trechos[Si]; }); if (Qi === "agua_fria") { Oi.redeMin = Ri.limites.redeMin; Oi.estMax = Ri.limites.estMax; }
});
return Pi ? Oi : null;
}
function s(Ji, Ki) {
var Li = Ji && Ji.pontoAF && Ji.pontoAF[Ki], Mi = d("HidHidraulica", "./hidhidraulica.js");
if (!Li || Li.pj_kpa == null || !Mi || !Mi.kpaParaM) return null;
var Ni = Mi.kpaParaM(Li.pj_kpa), Oi = Li.pm_kpa == null ? null : Mi.kpaParaM(Li.pm_kpa);
return (Oi == null ? "" : "Pm " + J(Oi, b.calc.casas) + " mca / ") + "Pju " + J(Ni, b.calc.casas) + " mca";
}
function t() { var Ji = d("BimInstPadrao", "./biminstpadrao.js"); return Ji && Ji.pronto && Ji.pronto() ? Ji : null; }
function u() { return d("SvgPdf", "./svgpdf.js"); }
function v() { return d("HidPranchasEdit", "./hidpranchasedit.js"); }
function w() { return d("BimInstNivel", "./biminstnivel.js"); }
function x() { return d("BimInstGeo", "./biminstgeo.js"); }
function y() { return d("HidKitDados", "./hidkitdados.js"); }
function z() { return d("HidPecas", "./hidpecas.js"); }
function A() { return d("HidQuadro", "./hidquadro.js"); }
function B() { return d("BimDxf", "./bimdxf.js"); }
function C() {
if (a.qrcode) return a.qrcode;
if (typeof require === "function") { try { return require("./vendor/qrcode.min.js"); } catch (Ji) { } }
return null;
}
function D(Ji) { return Array.isArray(Ji) ? Ji : []; }
function E(Ji) { return Ji == null ? "" : String(Ji); }
function F(Ji, Ki) { var Li = Number(Ji); return Ji != null && Ji !== "" && isFinite(Li) ? Li : Ki; }
function G(Ji) { return (typeof Ji === "number" && isFinite(Ji)) ? String(Math.round(Ji * 1000) / 1000) : "NaN"; }
function H(Ji) { return E(Ji).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function I(Ji) { return Ji < 10 ? "0" + Ji : String(Ji); }
function J(Ji, Ki) { if (Ji == null || !isFinite(Ji)) return "-"; return (Math.round(Ji * Math.pow(10, Ki)) / Math.pow(10, Ki)).toFixed(Ki).replace(".", ","); }
function K() { var Ji = new Date(); return I(Ji.getDate()) + "/" + I(Ji.getMonth() + 1) + "/" + Ji.getFullYear(); }
function L(Ji, Ki) { var Li = f(); return Li && Li.largTexto ? Li.largTexto(Ji, Ki) : E(Ji).length * Ki * g().K.larg; }
var M = { agua_fria: "ÁGUA FRIA", agua_quente: "ÁGUA QUENTE", esgoto: "ESGOTO", pluvial: "ÁGUAS PLUVIAIS", incendio: "INCÊNDIO", industrial: "FLUIDO INDUSTRIAL", gas: "GÁS (GLP)" };
var N = { agua_fria: "AF", agua_quente: "AQ", esgoto: "ES", pluvial: "AP", incendio: "IN", industrial: "IND", gas: "GAS" };
var O = { agua_fria: "AF", agua_quente: "AQ", esgoto: "ES", ventilacao: "VE", pluvial: "AP", incendio: "IN", industrial: "IND", gas: "GAS" };
var P = "Arial, Helvetica, sans-serif";
function Q(Ji) { var Ki = /ESC\s*1\s*:\s*(\d+)/.exec(E(Ji)); return Ki ? "1 : " + Ki[1] : E(Ji); }
function R(Ji, Ki) { var Li = b.tituloVista; return (2 * Li.r + Li.folgaNome + T(E(Ji), Li.hNome) + 4) * S(Ki); }
function S(Ji) { var Ki = Ji && Ji.papel && Ji.papel.w; return Ki > 0 ? Math.max(b.tituloVista.kPapelMin, Math.min(1, Ki / 841)) : 1; }
function T(Ji, Ki) { var Li = null; try { Li = u(); } catch (Mi) { Li = null; } return Li && Li.largura ? Li.largura(Ji, Ki) : L(Ji, Ki); }
function U(Ji, Ki, Li) {
if (!(Li > 0) || T(Ji, Ki) <= Li) return [Ji];
var Mi = [], Ni = "";
(Ji.match(/\([^)]*\)\S*|\S+/g) || []).forEach(function (Ri) { if (Mi.length && Ri.length <= 1 && Ri !== "-" && !/^[ea]$/i.test(Ri) && Mi[Mi.length - 1] !== "-") Mi[Mi.length - 1] += " " + Ri; else Mi.push(Ri); });
Mi = Mi.reduce(function (Ri, Si) { if (Ni) { if (Ni.indexOf(" ") >= 0 && /^(de|da|do|em|e|a)$/i.test(Si)) { Ri.push(Ni); } else Si = Ni + " " + Si; Ni = ""; } if (/(^| )(de|da|do|em|e|a)$/i.test(Si)) Ni = Si; else Ri.push(Si); return Ri; }, []).concat(Ni ? [Ni] : []);
var Oi = [], Pi = [];
function Qi(Ri) { return Ri.join(" "); }
Mi.forEach(function (Ri) {
if (Pi.length && T(Qi(Pi.concat([Ri])), Ki) > Li) {
var Si = Pi.lastIndexOf("-");
if (Si > 0 && Si < Pi.length - 1) { Oi.push(Qi(Pi.slice(0, Si + 1))); Pi = Pi.slice(Si + 1); } else { Oi.push(Qi(Pi)); Pi = []; }
}
Pi.push(Ri);
});
if (Pi.length) Oi.push(Qi(Pi));
return Oi;
}
function V(Ji, Ki, Li) {
var Mi = b.tituloVista, Ni = Q(Ki); if (!Ni || Mi.quebraNota === false || !(Li > 0)) return 0;
var Oi = Math.max((Ji._tituloK || 1) * (Ji._kFolha || 1), Mi.kMin), Pi = Mi.hEsc * Oi, Qi = 2 * Mi.r * Oi + (Mi.folgaNome + Mi.recuoEsc) * Oi;
return (U(Ni, Pi, Li - Qi).length - 1) * Pi * Mi.entrelinhaNota;
}
function W(Ji, Ki, Li, Mi, Ni, Oi) {
var Pi = Ji.E.T, Qi = Ni === false, Ri = Qi ? Oi : Ni, Si = Qi ? null : Oi;
if (!Qi && Si == null) { Ji._nVistaRv = (Ji._nVistaRv || 0) + 1; Si = Ji._nVistaRv; }
var Ti = b.tituloVista, Ui = Q(Ri), Vi = (Ji._tituloK || 1) * (Ji._kFolha || 1);
if (Ji._tituloMaxW > 0) { var Wi = (Qi ? 0 : 2 * Ti.r + Ti.folgaNome) + Math.max(T(Mi, Ti.hNome), Ui ? T(Ui, Ti.hEsc) + Ti.recuoEsc : 0); if (Wi * Vi > Ji._tituloMaxW) Vi = Ji._tituloMaxW / Wi; }
Vi = Math.max(Vi, Ti.kMin);
var Xi = Ti.r * Vi, Yi = Li + Math.max(Xi, (Ti.sobeNome + 0.76 * Ti.hNome) * Vi) + 0.4, Zi = Qi ? Ki : Ki + 2 * Xi + Ti.folgaNome * Vi, _i = Ti.hNome * Vi, $i = Math.max(Ti.hEsc * Vi, 1.8);
if (!Qi) { Ji.circ(Ki + Xi, Yi, Xi, "HID-TITULO-FINO"); Ji.texto(Ki + Xi, Yi, String(Si), _i, { al: "C", meio: true, attr: ' data-detalhe="' + Si + '"' }); }
Vd(Ji, Zi, Yi - Ti.sobeNome * Vi, Mi, _i, { attr: ' data-titulo="1"' }, true);
var aj = Zi + Ti.recuoEsc * Vi, bj = Ui ? U(Ui, $i, Ti.quebraNota !== false && Ji._escMaxW > 0 ? Ji._escMaxW - (aj - Ki) : 0) : [],
cj = Math.max.apply(null, [0].concat(bj.map(function (ej) { return T(ej, $i); })));
var dj = Math.max(T(Mi, _i), cj) + 4;
Ji.linha(Qi ? Ki : Ki + 2 * Xi, Yi, Zi + dj, Yi, "HID-TITULO-FINO");
if (Ui) {
bj.forEach(function (ej, fj) { Vd(Ji, aj, Yi + $i + Ti.desceEsc * Vi + fj * $i * Ti.entrelinhaNota, ej, $i, fj ? { attr: ' data-esc-linha="1"' } : { attr: ' data-esc-titulo="' + E(Ri).replace(/"/g, "") + '"' }, true); });
}
return 2 * Xi + 2.2;
}
function X(Ji, Ki) {
var Li = Ji.geometria(Ki, "paisagem", "RA"), Mi = b.margemEsqRef - Li.moldura.x; if (!(Mi > 0)) return Li;
Li.moldura = { x: Li.moldura.x + Mi, y: Li.moldura.y, w: Li.moldura.w - Mi, h: Li.moldura.h }; Li.area = { x: Li.area.x + Mi, y: Li.area.y, w: Li.area.w - Mi, h: Li.area.h }; return Li;
}
function Y(Ji, Ki) {
var Li = Ki.papel.w, Mi = Ki.papel.h, Ni = b.dobra; if (Math.abs(Li - 841) > 1 || Math.abs(Mi - 594) > 1) return 0;
Ni.xs.forEach(function (Oi) { Ji.linha(Oi, 0, Oi, Ni.faixa, "HID-TITULO-FINO"); Ji.linha(Oi, Mi - Ni.faixa, Oi, Mi, "HID-TITULO-FINO"); });
Ji.linha(Li - Ni.faixa, Ni.yDir, Li, Ni.yDir, "HID-TITULO-FINO"); return Ni.xs.length * 2 + 1;
}
function Z() {
var Ji = f(), Ki = Ji.estilo(), Li = b.pena;
function Mi(Ni, Oi, Pi, Qi) { Ki.camadas[Ni] = { mm: Oi, dash: Qi || null, cor: Pi || "#000" }; }
Mi("HID-AF-TUBO", Li.AF, b.cor.AF); Mi("HID-AQ-TUBO", Li.AQ, b.cor.AQ); Mi("HID-ES-TUBO", Li.ES, b.cor.ES);
Mi("HID-VE-TUBO", Li.VE, b.cor.VE, b.tracoVE);
Mi("HID-AF-ABAST-TUBO", Li.AF, Ab("Água fria - Abastecimento")); Mi("HID-AF-EXTR-TUBO", Li.AF, Ab("Água fria - Extravasor")); Mi("HID-AP-TUBO", Li.AP, b.cor.AP); Mi("HID-IN-TUBO", Li.IN, b.cor.IN); Mi("HID-IND-TUBO", Li.IND, b.cor.IND); Mi("HID-GAS-TUBO", Li.GAS, b.cor.GAS); Mi("HID-IN-COBERTURA", Li.fina, b.cor.IN, b.tracoCobertura);
Mi("HID-SIMBOLO", Li.simbolo); Mi("HID-COTA", Li.cota); Mi("HID-TEXTO", Li.fina); Mi("HID-EIXO", Li.eixo, "#000", b.tracoEixo);
Mi("HID-CONTEXTO", Li.contexto, "#7f7f7f"); Mi("HID-PAREDE", Li.parede, b.corParede); Mi("HID-TABELA", Li.tabela); Mi("HID-TITULO", Li.titulo); Mi("HID-TITULO-FINO", b.tituloVista.linhaMm); Mi("HID-MOLDURA", Li.moldura);
Mi("HID-PEND", Li.simbolo, b.vermelho, "3 1.5");
Mi("HID-CHAMADA", Li.cota); Mi("HID-CONEXAO", Li.cota); Mi("HID-LOUCA", Li.cota, b.arq.louca);
c.sis.forEach(function (Ni) { Mi(c.camada[Ni], Li.AF, c.cor[Ni]); });
Mi("HID-PSC-NA", Li.cota, c.corAgua, "3 1.5"); Mi("HID-PSC-FUNDO", Li.contexto, c.corFundo, "1.5 1.5"); Mi("HID-PSC-DET", Li.cota, "#000", "4 1.5");
Mi("HID-TIQUE", b.tiqueCota.mm); Ki.tique = { L: b.tiqueCota.diag / 2, camada: "HID-TIQUE" }; Ki.delimCota = b.delimCota;
Ki.camadas["MET-TABELA"] = Ki.camadas["HID-TABELA"]; Ki.camadas["MET-TITULO"] = Ki.camadas["HID-TITULO"]; Ki.camadas["MET-FINA"] = Ki.camadas["HID-COTA"];
return Ki;
}
function _(Ji, Ki, Li, Mi, Ni, Oi) {
var Pi = b.balaoCol, Qi = Ki.rBox, Ri = { x: (Ki.box[0] + Ki.box[2]) / 2 + Li, y: (Ki.box[1] + Ki.box[3]) / 2 + Mi, r: Qi, s: Ji.s.length, tb: Ji.tb.length, cx: Ji.caixas ? Ji.caixas.length : 0, sg: Ji.sg.length, ch: Oi || [],
an: Ki.an ? [Ki.an[0] + Li, Ki.an[1] + Mi] : null, trecho: Ki.trecho, lim: Ni ? { x0: Ni.x0 + Li, y0: Ni.y0 + Mi, x1: Ni.x1 + Li, y1: Ni.y1 + Mi } : null };
Ri.poe = function (Si, Ti) {
Ji.add('<circle cx="' + G(Si) + '" cy="' + G(Ti) + '" r="' + G(Qi) + '" fill="#fff" stroke="none" data-cam="HID-TITULO-FINO"/>');
Ji.circ(Si, Ti, Qi, "HID-TITULO-FINO"); Ji.linha(Si - Qi, Ti, Si + Qi, Ti, "HID-TITULO-FINO");
Ji.texto(Si, Ti - Pi.folgaTxt, Ki.s, Ki.h, { al: "C", attr: ' data-rotulo="coluna"' });
if (Ki.sub) Ji.texto(Si, Ti + Pi.folgaTxt + Ki.h * 0.72, Ki.sub, Ki.h, { al: "C", attr: ' data-rotulo="coluna-dn"' });
};
Ri.poe(Ri.x, Ri.y);
Ri.s1 = Ji.s.length; Ri.tb1 = Ji.tb.length; Ri.cx1 = Ji.caixas ? Ji.caixas.length : 0; Ri.sg1 = Ji.sg.length;
(Ji._grp = Ji._grp || []).push(Ri);
}
function $(Ji, Ki) { var Li = Ji._vistos || (Ji._vistos = {}); D(Ki).forEach(function (Mi) { var Ni = Mi && typeof Mi === "object" ? Mi.id : Mi; if (Ni != null) Li[Ni] = 1; }); }
function aa(Ji, Ki, Li, Mi, Ni) {
var Oi = {};
var Pi = {};
D(Ki.linhas).forEach(function (Vi) {
if (Ni && Vi.tipo === "tubo") Ni.tubos.push([Vi.x1 + Li, Vi.y1 + Mi, Vi.x2 + Li, Vi.y2 + Mi]);
else if (Ni && Vi.tipo === "cota") Ni.cotas.push([Vi.x1 + Li, Vi.y1 + Mi, Vi.x2 + Li, Vi.y2 + Mi]);
if (Vi.tipo === "tubo") $(Ji, [Vi.trecho]);
if (Vi.oculto) return;
if (Vi.fino) {
var Wi = (Ji.E && Ji.E.camadas && Ji.E.camadas[Vi.camada]) || {};
Ji.sg.push([Vi.x1 + Li, Vi.y1 + Mi, Vi.x2 + Li, Vi.y2 + Mi]);
Ji.add('<line x1="' + G(Vi.x1 + Li) + '" y1="' + G(Vi.y1 + Mi) + '" x2="' + G(Vi.x2 + Li) + '" y2="' + G(Vi.y2 + Mi) + '" stroke="' + (Wi.cor || "#000") + '" stroke-width="' + G(b.elev.pena) + '"' + (Wi.dash ? ' stroke-dasharray="' + Wi.dash + '"' : "") + ' data-cam="' + Vi.camada + '" data-trecho="' + H(Vi.trecho) + '" data-fino="1"/>');
return;
}
if (Vi.tipo === "chamada" && Vi.rot === "coluna") (Oi[Vi.trecho] = Oi[Vi.trecho] || []).push({ s: Ji.s.length, sg: Ji.sg.length });
else if (Vi.tipo === "chamada" && Vi.rot !== "codigo") (Pi[Vi.trecho + "|" + (Vi.rot || "")] = Pi[Vi.trecho + "|" + (Vi.rot || "")] || []).push({ s: Ji.s.length, sg: Ji.sg.length });
Ji.linha(Vi.x1 + Li, Vi.y1 + Mi, Vi.x2 + Li, Vi.y2 + Mi, Vi.tipo === "chamada" ? "HID-CHAMADA" : Vi.camada, ' data-trecho="' + H(Vi.trecho) + '"');
if (Vi.tipo === "chamada" && Vi.rot === "codigo" && !Vi.semSeta) {
var Xi = Vi.x2 - Vi.x1, Yi = Vi.y2 - Vi.y1, Zi = Math.hypot(Xi, Yi);
if (Zi > b.seta.c * 1.5) { var _i = Xi / Zi, $i = Yi / Zi, aj = Vi.x1 + Li, bj = Vi.y1 + Mi, cj = aj + _i * b.seta.c, dj = bj + $i * b.seta.c;
Ji.cheio([[aj, bj], [cj - $i * b.seta.l, dj + _i * b.seta.l], [cj + $i * b.seta.l, dj - _i * b.seta.l]], "#000"); }
}
});
D(Ki.cotas).forEach(function (Vi) { Ji.cota(Vi.x1 + Li, Vi.y1 + Mi, Vi.x2 + Li, Vi.y2 + Mi, Vi.off, Vi.s, { h: Ji.E.T.cota, leituraNorma: true }); });
var Qi = D(Ki.linhas).filter(function (Vi) { return Vi.tipo === "tubo" && !Vi.oculto; }).map(function (Vi) { return [Vi.x1 + Li, Vi.y1 + Mi, Vi.x2 + Li, Vi.y2 + Mi]; });
D(Ki.simbolos).forEach(function (Vi) {
var Wi = Vi.x + Li, Xi = Vi.y + Mi;
if (Ni && Vi.tipo !== "obst" && Vi.tipo !== "seta" && Vi.tipo !== "no" && Vi.r > 0) (Ni.pecas = Ni.pecas || []).push([Wi - Vi.r, Xi - Vi.r, Wi + Vi.r, Xi + Vi.r]);
if (Vi.desenhado && (Vi.tipo === "caixa" || Vi.tipo === "prumada")) return;
if (Vi.tipo === "conexao") { zc(Ji, Vi, Wi, Xi); return; }
if (Vi.tipo === "pecaElev") { var Yi = Vi.r; Ji.ret(Wi - Yi, Xi - Yi, 2 * Yi, 2 * Yi, "HID-SIMBOLO"); if (!/terminal/.test(Vi.peca)) Ji.circ(Wi, Xi, Yi * 0.6, "HID-SIMBOLO"); return; }
if (Vi.tipo === "transposicao") { var Zi = Qi.length ? da(Qi, Wi, Xi, b.simbCx.tolNo) : []; ba(Ji, "curva_transposicao", Wi, Xi, Zi.length ? Zi : [[1, 0]]); return; }
if ((Vi.tipo === "joelho" || Vi.tipo === "te") && Qi.length) { var _i = da(Qi, Wi, Xi, b.simbCx.tolNo); if (_i.length >= 2) { ba(Ji, Vi.tipo === "te" ? (_i.length >= 4 ? "cruzeta" : "te") : "joelho", Wi, Xi, _i); return; } }
if (Vi.tipo === "joelho" || Vi.tipo === "ponto" || Vi.tipo === "balao" || Vi.tipo === "prumada") Ji.circ(Wi, Xi, Vi.r, "HID-SIMBOLO");
else if (Vi.tipo === "te" || Vi.tipo === "no") Ji.ponto(Wi, Xi, Vi.r, "#000");
else if (Vi.tipo === "caixa") Ji.ret(Wi - Vi.r, Xi - Vi.r, 2 * Vi.r, 2 * Vi.r, "HID-SIMBOLO");
else if (Vi.tipo === "registro" && Vi.ac) { var $i = Qi.length ? da(Qi, Wi, Xi, Vi.r * 1.5) : []; ca(Ji, Vi.ac, Wi, Xi, Vi.r, $i[0] || [1, 0]); }
else if (Vi.tipo === "seta" && Vi.pts) { if (Vi.haste) Ji.linha(Vi.haste[0] + Li, Vi.haste[1] + Mi, Vi.haste[2] + Li, Vi.haste[3] + Mi, "HID-TITULO-FINO"); Ji.cheio(Vi.pts.map(function (aj) { return [aj[0] + Li, aj[1] + Mi]; }), "#000"); }
});
var Ri = {}; D(Ki.simbolos).forEach(function (Vi) { if (Vi.tipo === "balao") Ri[E(Vi.id) + "|" + E(Vi.trecho)] = 1; });
var Si = {}, Ti = {}; D(Ki.linhas).forEach(function (Vi) { if (Vi.trecho == null) return; if (Vi.tipo === "tubo" && !Vi.oculto) (Si[Vi.trecho] = Si[Vi.trecho] || []).push(Vi); else if (Vi.tipo === "chamada") Ti[Vi.trecho + "|" + (Vi.rot || "")] = 1; });
function Ui(Vi) {
var Wi = Si[Vi.trecho]; if (Ti[Vi.trecho + "|" + (Vi.tipo || "")] || Ti[Vi.trecho + "|"]) return Vi.alvo ? [Vi.alvo[0] + Li, Vi.alvo[1] + Mi] : undefined;
if (!Wi) return Vi.alvo ? [Vi.alvo[0] + Li, Vi.alvo[1] + Mi] : undefined;
var Xi = L(Vi.s, Vi.h), Yi = Vi.al || "C", Zi = Yi === "C" ? Vi.x : (Yi === "D" ? Vi.x - Xi / 2 : Vi.x + Xi / 2), _i = Vi.y - 0.36 * Vi.h, $i = null;
Wi.forEach(function (aj) { var bj = aj.x2 - aj.x1, cj = aj.y2 - aj.y1, dj = bj * bj + cj * cj, ej = dj ? Math.max(0, Math.min(1, ((Zi - aj.x1) * bj + (_i - aj.y1) * cj) / dj)) : 0, fj = aj.x1 + bj * ej, gj = aj.y1 + cj * ej, hj = Math.hypot(Zi - fj, _i - gj); if (!$i || hj < $i.d) $i = { d: hj, x: fj, y: gj }; });
return [$i.x + Li, $i.y + Mi];
}
D(Ki.textos).forEach(function (Vi) {
if (Vi.tipo === "coluna" && Vi.rBox > 0 && Vi.box) { _(Ji, Vi, Li, Mi, Ki.lim, Oi[Vi.trecho]); return; }
if (Vi.linhas && Vi.linhas.length > 1) {
var Wi = g().K, Xi = Vi.folhaDe ? E(Vi.folhaDe) + "|" + (D(Ki.sistemas).indexOf("esgoto") >= 0 ? "esgoto" : "agua") : null, Yi = Vi.linhas.length - 1;
if (Xi) $b.push({ id: E(Vi.folhaDe), nome: E(Vi.linhas[0]).toUpperCase() });
Vi.linhas.forEach(function (Zi, _i) { Ji.texto(Vi.x + Li, Vi.y + Mi + _i * Vi.h * Wi.entreLinhas, Zi, Vi.h, { al: Vi.al || "C", evitar: !Xi, attr: ' data-rotulo="' + H(Vi.tipo) + '"' + (_i ? ' data-cont="1"' : "") + (Xi && _i === Yi ? ' data-chamada-folha="' + H(Xi) + '"' : "") }); });
return;
}
Ji.texto(Vi.x + Li, Vi.y + Mi, Vi.s, Vi.h, { al: Vi.al || "C", evitar: !Vi.fixo && !Ri[E(Vi.s) + "|" + E(Vi.trecho)], alvo: Ui(Vi), lider: Pi[Vi.trecho + "|" + (Vi.tipo || "")], cor: Vi.tipo === "aparelho" || Vi.tipo === "produto" ? b.corPeca : undefined, attr: ' data-rotulo="' + H(Vi.tipo) + '"' });
});
}
function ba(Ji, Ki, Li, Mi, Ni, Oi) {
var Pi = b.simbCx, Qi = "HID-SIMBOLO";
function Ri(dj, ej, fj) { var gj = Li + dj[0] * ej, hj = Mi + dj[1] * ej, ij = -dj[1] * (fj || Pi.meio), jj = dj[0] * (fj || Pi.meio); Ji.add('<line x1="' + G(gj - ij) + '" y1="' + G(hj - jj) + '" x2="' + G(gj + ij) + '" y2="' + G(hj + jj) + '" stroke="' + (Oi || "#000") + '" stroke-width="' + G(Pi.pena) + '" data-cam="' + Qi + '"/>'); }
Ki = E(Ki);
if (/^curva_transposicao/.test(Ki)) {
var Si = Ni[0] || [1, 0], Ti = -Si[1], Ui = Si[0]; if (Ui > 0) { Ti = -Ti; Ui = -Ui; }
var Vi = Pi.arco, Wi = Pi.alturaArco;
Ri(Si, Vi); Ri([-Si[0], -Si[1]], Vi);
Ji.add('<path d="M' + G(Li - Si[0] * Vi) + " " + G(Mi - Si[1] * Vi) + " Q" + G(Li + Ti * Wi * 2) + " " + G(Mi + Ui * Wi * 2) + " " + G(Li + Si[0] * Vi) + " " + G(Mi + Si[1] * Vi) + '" fill="none" stroke="' + (Oi || "#000") + '" stroke-width="' + G(Pi.pena) + '" data-cam="' + Qi + '"/>');
return;
}
if (/^luva|uniao|luva_correr/.test(Ki)) { var Xi = Ni[0] || [1, 0]; Ri(Xi, Pi.luva); Ri([-Xi[0], -Xi[1]], Pi.luva); return; }
if (/^reducao|^bucha/.test(Ki)) { var Yi = Ni[0] || [1, 0], Zi = Pi.meio; Ji.add('<polygon points="' + G(Li + Yi[0] * Zi * 1.4) + "," + G(Mi + Yi[1] * Zi * 1.4) + " " + G(Li - Yi[1] * Zi) + "," + G(Mi + Yi[0] * Zi) + " " + G(Li + Yi[1] * Zi) + "," + G(Mi - Yi[0] * Zi) + '" fill="none" stroke="' + (Oi || "#000") + '" stroke-width="' + G(Pi.pena) + '" data-cam="' + Qi + '"/>'); return; }
if (/^cap|tampao|plug/.test(Ki)) { var _i = Ni[0] || [1, 0], $i = Pi.meio; Ji.add('<polygon points="' + G(Li - _i[0] * $i * 1.2) + "," + G(Mi - _i[1] * $i * 1.2) + " " + G(Li - _i[1] * $i) + "," + G(Mi + _i[0] * $i) + " " + G(Li + _i[1] * $i) + "," + G(Mi - _i[0] * $i) + '" fill="' + (Oi || "#000") + '" stroke="none" data-cam="' + Qi + '"/>'); return; }
Ni.forEach(function (dj) { Ri(dj, Pi.dist); });
if (/^curva/.test(Ki) && Ni.length >= 2) {
var aj = Ni[0], bj = Ni[1], cj = Pi.dist * 0.75;
Ji.add('<path d="M' + G(Li + aj[0] * cj) + " " + G(Mi + aj[1] * cj) + " Q" + G(Li) + " " + G(Mi) + " " + G(Li + bj[0] * cj) + " " + G(Mi + bj[1] * cj) + '" fill="none" stroke="' + (Oi || "#000") + '" stroke-width="' + G(Pi.pena) + '" data-cam="' + Qi + '"/>');
}
}
function ca(Ji, Ki, Li, Mi, Ni, Oi) {
var Pi = -Oi[1], Qi = Oi[0]; if (Qi > 0) { Pi = -Pi; Qi = -Qi; }
Ji.poli([[Li - Oi[0] * Ni + Pi * Ni, Mi - Oi[1] * Ni + Qi * Ni], [Li + Oi[0] * Ni - Pi * Ni, Mi + Oi[1] * Ni - Qi * Ni], [Li + Oi[0] * Ni + Pi * Ni, Mi + Oi[1] * Ni + Qi * Ni], [Li - Oi[0] * Ni - Pi * Ni, Mi - Oi[1] * Ni - Qi * Ni]], "HID-SIMBOLO", true);
var Ri = Li + Pi * Ni * 1.8, Si = Mi + Qi * Ni * 1.8; Ji.linha(Li, Mi, Ri, Si, "HID-SIMBOLO");
if (/pressao/.test(String(Ki))) Ji.circ(Li + Pi * Ni * 2.3, Mi + Qi * Ni * 2.3, Ni * 0.5, "HID-SIMBOLO");
else Ji.linha(Ri - Oi[0] * Ni * 0.7, Si - Oi[1] * Ni * 0.7, Ri + Oi[0] * Ni * 0.7, Si + Oi[1] * Ni * 0.7, "HID-SIMBOLO");
}
function da(Ji, Ki, Li, Mi) {
var Ni = [];
Ji.forEach(function (Oi) {
[[Oi[0], Oi[1], Oi[2], Oi[3]], [Oi[2], Oi[3], Oi[0], Oi[1]]].forEach(function (Pi) {
if (Math.abs(Pi[0] - Ki) <= Mi && Math.abs(Pi[1] - Li) <= Mi) { var Qi = Pi[2] - Pi[0], Ri = Pi[3] - Pi[1], Si = Math.hypot(Qi, Ri); if (Si > 1e-6 && !Ni.some(function (Ti) { return Ti[0] * Qi / Si + Ti[1] * Ri / Si > 0.995; })) Ni.push([Qi / Si, Ri / Si]); }
});
});
return Ni;
}
function ea(Ji, Ki, Li) {
return D(Ji.trechos).filter(function (Mi) {
if (!(Mi.sistema === Ki || (Ki === "esgoto" && Mi.sistema === "ventilacao"))) return false;
var Ni = Math.min(Mi.p1.y, Mi.p2.y), Oi = Math.max(Mi.p1.y, Mi.p2.y), Pi = g().K.tolPiso_m, Qi = Li.base != null ? Li.base : Li.cota, Ri = Li.sup != null ? Li.sup : Li.topo;
if (!/^(esgoto|ventilacao|pluvial)$/.test(Ki)) { if (Li.base != null && isFinite(Li.base)) Qi = Li.cota; if (Li.sup != null && isFinite(Li.sup)) Ri = Li.topo; }
if (Mi.vertical) return Oi > Qi + Pi && Ni < Ri - Pi;
var Si = (Mi.p1.y + Mi.p2.y) / 2;
return Si >= Qi - Pi && Si < Ri - Pi;
});
}
function fa(Ji, Ki, Li, Mi, Ni) {
var Oi = Ji.filter(function ($i) { return !$i.vertical; }), Pi = {}, Qi = {};
function Ri($i) { var aj = (Ki[$i.sistema] || {})[$i.id]; return String(aj && aj.dn != null ? aj.dn : $i.dn); }
function Si($i) { var aj = (Ki[$i.sistema] || {})[$i.id]; return !!(aj && aj.declividadeMin_pct != null && aj.declividade_pct != null && aj.declividadeMin_pct > aj.declividade_pct && J(aj.declividadeMin_pct, 1) !== J(aj.declividade_pct, 1)); }
function Ti($i) { while (Pi[$i] !== $i) { Pi[$i] = Pi[Pi[$i]]; $i = Pi[$i]; } return $i; }
Oi.forEach(function ($i) { Pi[$i.id] = $i.id; });
function Ui($i, aj) { return Math.abs($i.x - aj.x) < Li.tolNo_m && Math.abs($i.z - aj.z) < Li.tolNo_m; }
for (var Vi = 0; Vi < Oi.length; Vi++) for (var Wi = Vi + 1; Wi < Oi.length; Wi++) {
var Xi = Oi[Vi], Yi = Oi[Wi];
if (Xi.sistema !== Yi.sistema || Ri(Xi) !== Ri(Yi)) continue;
if (Ui(Xi.p1, Yi.p1) || Ui(Xi.p1, Yi.p2) || Ui(Xi.p2, Yi.p1) || Ui(Xi.p2, Yi.p2)) Pi[Ti(Xi.id)] = Ti(Yi.id);
}
var Zi = {};
Oi.forEach(function ($i) { var aj = Ti($i.id), bj = Math.sqrt(Math.pow($i.p2.x - $i.p1.x, 2) + Math.pow($i.p2.z - $i.p1.z, 2)); if (!Zi[aj] || bj > Zi[aj].L) Zi[aj] = { id: $i.id, L: bj }; });
var _i = {}; if (Mi) Oi.forEach(function ($i) { if (Mi[$i.id]) _i[Ti($i.id)] = true; });
Object.keys(Zi).forEach(function ($i) { if (!_i[$i]) Qi[Zi[$i].id] = true; });
if (Ni) Object.keys(Zi).forEach(function ($i) {
var aj = Zi[$i].id, bj = Oi.filter(function (dj) { return Ti(dj.id) === $i; }), cj = bj.reduce(function (dj, ej) { return dj + Math.hypot(ej.p2.x - ej.p1.x, ej.p2.z - ej.p1.z); }, 0);
if (!Qi[aj] || !/^agua/.test(bj[0].sistema) || cj * Ni.s >= Ni.mm) return;
if (Ji.some(function (dj) { return dj.vertical && dj.sistema === bj[0].sistema && Ri(dj) === Ri(bj[0]) && Ni.nome(dj) && bj.some(function (ej) { return Ui(ej.p1, dj.p1) || Ui(ej.p2, dj.p1); }); })) delete Qi[aj];
});
Oi.forEach(function ($i) { if (Si($i)) Qi[$i.id] = true; });
return Qi;
}
function ga(Ji, Ki, Li, Mi, Ni, Oi, Pi) {
Pi = Pi || {};
var Qi = g(), Ri = Qi.K, Si = [], Ti = [], Ui = [], Vi = [], Wi = [], Xi = [], Yi = typeof Pi.nome === "function" ? Pi.nome : function (fj) { return fj; };
var Zi = {}; Mi.forEach(function (fj) { Zi[fj.id] = 1; });
function _i(fj) { return [fj.x * Oi, fj.z * Oi]; }
var $i = Pi.etiquetas || {}, aj = Ki.tq, bj = Pi.colunas || {}, cj = fa(Mi, Ki, Ri, $i, Pi.semBalaoCol ? null : { s: Oi, mm: b.tocoDoBalao, nome: function (fj) { return (Ki.prum && Ki.prum[fj.id]) || (bj[fj.id] && bj[fj.id].nome); } });
D(Pi.segExtra).forEach(function (fj) { Vi.push(fj); });
D(Pi.obstaculos).forEach(function (fj, gj) { Ti.push({ tipo: "obst", x: (fj[0] + fj[2]) / 2, y: (fj[1] + fj[3]) / 2, r: 0, camada: "HID-SIMBOLO", box: fj, id: "obst" + gj, desenhado: true }); });
Mi.forEach(function (fj) {
var gj = Qi.SIGLA_SISTEMA[fj.sistema] || "AF", hj = (Ki[fj.sistema] || {})[fj.id], ij = _i(fj.p1), jj = _i(fj.p2);
var kj = !hj || hj.dn == null || hj.status === "pendente";
var lj = t(), mj = hj && hj.dn != null ? hj.dn : fj.dn, nj = [q(fj, hj, true)];
void kj; void lj; void mj;
if ((fj.sistema === "esgoto" || fj.sistema === "pluvial") && !fj.vertical && hj && hj.declividade_pct != null) {
if (hj.declividadeMin_pct != null && hj.declividadeMin_pct > hj.declividade_pct && J(hj.declividadeMin_pct, 1) !== J(hj.declividade_pct, 1)) nj.push("i ≥ " + J(hj.declividadeMin_pct, 1) + "% (modelo " + J(hj.declividade_pct, 1) + "%: corrigir)");
else nj.push("i=" + J(hj.declividade_pct, 1) + "%");
}
if (!hj) Xi.push("Trecho " + fj.id + ": sem resultado de cálculo; DN do modelo na planta.");
if (fj.vertical) {
var oj = (Ki.prum && Ki.prum[fj.id]) || aj[fj.id] || (bj[fj.id] ? bj[fj.id].nome : "");
Ti.push({ tipo: "prumada", x: ij[0], y: ij[1], r: b.rPrumada, camada: "HID-SIMBOLO", box: [ij[0] - b.rPrumada, ij[1] - b.rPrumada, ij[0] + b.rPrumada, ij[1] + b.rPrumada], id: fj.id, desenhado: !!Pi.medio });
if (Pi.medio && !oj) return;
if (Pi.semSub && /^SR-/.test(oj) && Pi.semSub(fj.p1)) return;
var pj = oj ? l(Ki, fj.id) : null; if (pj && nj[0]) nj[0] = nj[0].replace(/\d+/, pj);
var qj = (oj ? oj + "  " : "") + nj.join("  ");
if (Wi.some(function ($j) { return ($j.tipo === "dn" || $j.tipo === "coluna") && ($j.sPr || $j.s) === qj && $j.anchors && $j.anchors[0] && Math.hypot($j.anchors[0][0] - ij[0], $j.anchors[0][1] - ij[1]) < 30; })) return;
var rj = function ($j) { var ak = /ø\s*(\d+)/.exec($j || ""); return ak ? +ak[1] : 0; };
var sj = oj && !Pi.semBalaoCol ? Wi.filter(function ($j) { return $j.tipo === "coluna" && $j.s === oj && $j.anchors && $j.anchors[0] && Math.hypot($j.anchors[0][0] - ij[0], $j.anchors[0][1] - ij[1]) < 30; })[0] : null;
if (sj) { if (rj(nj.join(" ")) > rj(sj.sub)) { sj.sub = nj.join("  "); sj.rBox = Math.max(sj.rBox, L(sj.sub, b.balaoCol.h) / 2 + b.balaoCol.minLado); } return; }
if (oj && !Pi.semBalaoCol) { var tj = b.balaoCol, uj = nj.join("  "), vj = Math.max(tj.r, L(oj, tj.h) / 2 + tj.minLado, L(uj, tj.h) / 2 + tj.minLado); Wi.push({ s: oj, sub: uj, sPr: qj, h: tj.h, tipo: "coluna", rBox: vj, camada: "HID-TEXTO", trecho: fj.id, anchors: [ij], prio: 2, d0: b.rPrumada + 0.6 }); return; }
Wi.push({ s: qj, h: b.hRotPlanta, tipo: "dn", camada: "HID-TEXTO", trecho: fj.id, anchors: [ij], prio: 2, d0: b.rPrumada + 0.6 });
return;
}
Si.push({ x1: ij[0], y1: ij[1], x2: jj[0], y2: jj[1], camada: "HID-" + gj + "-TUBO", tipo: "tubo", trecho: fj.id, oculto: !!Pi.medio });
Vi.push([ij[0], ij[1], jj[0], jj[1]]);
var wj = Ri.ancoras.map(function ($j) { return [ij[0] + (jj[0] - ij[0]) * $j, ij[1] + (jj[1] - ij[1]) * $j]; });
var xj = Pi.medio && typeof Pi.deTubo === "function" ? Pi.deTubo(fj) / 1000 * Oi / 2 + b.folgaRotulo : null;
if ($i[fj.id]) {
var yj = $i[fj.id], zj = b.hRotPlanta, Aj = Qi.largTexto(yj.s, zj), Bj = zj * Ri.caixaAlt, Cj = [yj.x - Aj / 2, yj.y - Bj / 2, yj.x + Aj / 2, yj.y + Bj / 2];
Ti.push({ tipo: "obst", x: yj.x, y: yj.y, r: 0, camada: "HID-SIMBOLO", box: Cj, id: "etq-" + fj.id, desenhado: true });
Ui.push({ s: yj.s, x: yj.x, y: Cj[1] + zj * Ri.base, h: zj, al: "C", camada: "HID-TEXTO", tipo: "dn", trecho: fj.id, box: Cj, etiqueta: true });
if (yj.ch || Math.sqrt((yj.x - yj.mx) * (yj.x - yj.mx) + (yj.y - yj.my) * (yj.y - yj.my)) > Math.max(Bj, Aj / 2) + Ri.chamadaMin) {
var Dj = Math.max(Cj[0], Math.min(yj.mx, Cj[2])), Ej = Math.max(Cj[1], Math.min(yj.my, Cj[3]));
Si.push({ x1: yj.mx, y1: yj.my, x2: Dj, y2: Ej, camada: "HID-COTA", tipo: "chamada", rot: "dn", trecho: fj.id, pena: Ri.penas.chamada });
}
}
else if (cj[fj.id]) Wi.push({ s: nj.join("  "), h: b.hRotPlanta, tipo: "dn", camada: "HID-TEXTO", trecho: fj.id, anchors: wj, prio: 3, chamadaMin: Pi.medio ? b.chamadaPlanta : null, d0: xj, comprimento: Math.sqrt((jj[0] - ij[0]) * (jj[0] - ij[0]) + (jj[1] - ij[1]) * (jj[1] - ij[1])) });
var Fj = (fj.sistema === "agua_fria" || fj.sistema === "agua_quente") && !!cj[fj.id] && hj && hj.pDe;
if (Fj) { var Gj = _i(hj.pDe); if (Math.hypot(Gj[0] - jj[0], Gj[1] - jj[1]) < Math.hypot(Gj[0] - ij[0], Gj[1] - ij[1])) { var Hj = ij; ij = jj; jj = Hj; } }
if (fj.sistema === "esgoto" || fj.sistema === "pluvial" || Fj) {
var Ij = jj[0] - ij[0], Jj = jj[1] - ij[1], Kj = Math.sqrt(Ij * Ij + Jj * Jj);
if (Kj >= 2 * Ri.arrComp && Qi.setaPermitida(fj, Ti, ij[0] + Ij * Ri.arrPos, ij[1] + Jj * Ri.arrPos)) {
var Lj = b.setaFluxo, Mj = Ij / Kj, Nj = Jj / Kj, Oj = -Nj * Lj.afasta, Pj = Mj * Lj.afasta, Qj = ij[0] + Ij * Ri.arrPos + Oj, Rj = ij[1] + Jj * Ri.arrPos + Pj, Sj = (Lj.haste + Lj.ponta) / 2, Tj = -Nj * Lj.larg / 2, Uj = Mj * Lj.larg / 2;
var Vj = Qj - Mj * Sj, Wj = Rj - Nj * Sj, Xj = Vj + Mj * Lj.haste, Yj = Wj + Nj * Lj.haste, Zj = Qj + Mj * Sj, _j = Rj + Nj * Sj;
Ti.push({ tipo: "seta", x: Qj, y: Rj, r: Sj, camada: "HID-SIMBOLO", id: fj.id, box: [Math.min(Vj, Zj) - Lj.larg / 2, Math.min(Wj, _j) - Lj.larg / 2, Math.max(Vj, Zj) + Lj.larg / 2, Math.max(Wj, _j) + Lj.larg / 2],
haste: [Vj, Wj, Xj, Yj], pts: [[Zj, _j], [Xj + Tj, Yj + Uj], [Xj - Tj, Yj - Uj]] });
}
}
});
var dj = {};
D(Ji.ligacoes).forEach(function (fj) {
if (!Zi[fj.trecho] || dj[fj.alvo] || fj.tipo === "acessorio") return;
if (typeof Pi.noPapel === "function" && !Pi.noPapel(fj)) return;
dj[fj.alvo] = 1;
var gj = _i(fj), hj = fj.tipo === "peca" ? Ri.caixaL / 2 : Ri.rPonto;
Ti.push({ tipo: fj.tipo === "peca" ? "caixa" : "ponto", x: gj[0], y: gj[1], r: hj, camada: "HID-SIMBOLO", box: [gj[0] - hj, gj[1] - hj, gj[0] + hj, gj[1] + hj], id: fj.alvo, desenhado: !!(Pi.medio && fj.tipo === "peca") });
var ij = fj.tipo === "peca" ? Gb(Ji, fj.alvo) : Yi(fj.famInst || fj.alvo);
if (ij && typeof Pi.textoPonto === "function") ij = Pi.textoPonto(fj, ij);
if (ij && fj.famInst && Wi.some(function (jj) { return jj.tipo === "aparelho" && jj.famInst === fj.famInst && jj.s === E(ij) && Math.hypot(jj.anchors[0][0] - gj[0], jj.anchors[0][1] - gj[1]) < 30; })) return;
if (ij) Wi.push({ s: E(ij), h: b.hRotPlanta, tipo: "aparelho", camada: "HID-TEXTO", trecho: fj.trecho, famInst: fj.famInst, anchors: [gj], prio: 0 });
});
D(Ji.acessorios).forEach(function (fj) {
if (!(Zi[fj.trecho] || Zi[fj.novoId]) || (typeof Pi.noPapel === "function" && !Pi.noPapel(fj.centro, fj))) return;
var gj = _i(fj.centro), hj = Ri.regC / 2;
Si.push({ x1: gj[0] - hj, y1: gj[1] - hj, x2: gj[0] + hj, y2: gj[1] + hj, camada: "HID-SIMBOLO", tipo: "registro", trecho: fj.id });
Si.push({ x1: gj[0] - hj, y1: gj[1] + hj, x2: gj[0] + hj, y2: gj[1] - hj, camada: "HID-SIMBOLO", tipo: "registro", trecho: fj.id });
Ti.push({ tipo: "registro", x: gj[0], y: gj[1], r: hj, camada: "HID-SIMBOLO", box: [gj[0] - hj, gj[1] - hj, gj[0] + hj, gj[1] + hj], id: fj.id, desenhado: true });
Wi.push({ s: E(({ registro_gaveta: "RG", registro_esfera: "RE", registro_pressao: "RP", valvula_retencao: "VR" })[fj.acessorio] || "RG") + " DN " + fj.dn, h: b.hRotPlanta, tipo: "registro", camada: "HID-TEXTO", trecho: fj.id, anchors: [gj], prio: 1 });
});
D(Pi.cotasFundo).forEach(function (fj, gj) { Wi.push({ s: fj.t, h: b.hRotPlanta, tipo: "cf", camada: "HID-TEXTO", trecho: "cf:" + fj.id + ":" + gj, anchors: [[fj.x * Oi, fj.y * Oi]], prio: 2 }); });
D(Pi.extras).forEach(function (fj) { Wi.push({ s: fj.s, h: b.hRotPlanta, tipo: "proj", camada: "HID-TEXTO", trecho: fj.id, anchors: fj.anchors, prio: 3 }); });
if (Pi.devolverPend) return { pend: Wi, seg: Vi, simbolos: Ti, linhas: Si, textos: [], avisos: Xi, trechos: Mi.map(function (fj) { return fj.id; }) };
var ej = Pi.cotasTrechos ? ja(Mi, Oi, Vi, Ti, Pi.cotaFora) : [];
if (Pi.limite && Qi.distribuir) Wi = Qi.distribuir(Wi, Ti, Si, Ui, Vi, { lim: Pi.limite, louca: Pi.louca });
Qi.afastar(Wi, Ti, Si, Ui, Vi, Xi, Pi.limite || null);
return { linhas: Si, simbolos: Ti, textos: Ui, avisos: Xi, cotas: ej, lim: Pi.limite || null, trechos: Mi.map(function (fj) { return fj.id; }) };
}
function ha(Ji, Ki, Li, Mi) {
function Ni(Oi, Pi, Qi) { return (Pi[0] - Oi[0]) * (Qi[1] - Oi[1]) - (Pi[1] - Oi[1]) * (Qi[0] - Oi[0]); }
return Ni(Ji, Ki, Li) * Ni(Ji, Ki, Mi) < -1e-9 && Ni(Li, Mi, Ji) * Ni(Li, Mi, Ki) < -1e-9;
}
function ia(Ji, Ki, Li, Mi, Ni) {
var Oi = Li - Ji, Pi = Mi - Ki, Qi = 0, Ri = 1, Si = [-Oi, Oi, -Pi, Pi], Ti = [Ji - Ni[0], Ni[2] - Ji, Ki - Ni[1], Ni[3] - Ki];
for (var Ui = 0; Ui < 4; Ui++) { if (Si[Ui] === 0) { if (Ti[Ui] < 0) return false; } else { var Vi = Ti[Ui] / Si[Ui]; if (Si[Ui] < 0) { if (Vi > Ri) return false; if (Vi > Qi) Qi = Vi; } else { if (Vi < Qi) return false; if (Vi < Ri) Ri = Vi; } } }
return true;
}
function ja(Ji, Ki, Li, Mi, Ni) {
var Oi = b.cotaTrecho, Pi = Z().T.cota, Qi = {}, Ri = [], Si = {}, Ti = [], Ui = [];
function Vi(Yi) { return Math.round(Yi.x * 50) + "|" + Math.round(Yi.z * 50); }
Ji.forEach(function (Yi) {
var Zi = Yi.vertical || (Math.abs(Yi.p1.x - Yi.p2.x) < 0.02 && Math.abs(Yi.p1.z - Yi.p2.z) < 0.02);
if (Zi) { var _i = Vi(Yi.p1); Qi[_i] = (Qi[_i] || 0) + 1; return; }
var $i = Math.hypot(Yi.p2.x - Yi.p1.x, Yi.p2.z - Yi.p1.z), aj = { t: Yi, u: [(Yi.p2.x - Yi.p1.x) / $i, (Yi.p2.z - Yi.p1.z) / $i], nos: [Vi(Yi.p1), Vi(Yi.p2)], pts: [Yi.p1, Yi.p2] };
Ri.push(aj); aj.nos.forEach(function (bj) { Qi[bj] = (Qi[bj] || 0) + 1; (Si[bj] = Si[bj] || []).push(aj); });
});
var Wi = [], Xi = [];
Ri.forEach(function (Yi, Zi) {
if (Wi[Zi]) return; Wi[Zi] = 1;
var _i = Yi.pts.slice(), $i = Yi.nos.slice();
[0, 1].forEach(function (cj) {
var dj = Yi;
for (;;) {
var ej = $i[cj]; if (Qi[ej] !== 2) break;
var fj = D(Si[ej]).filter(function (hj) { return hj !== dj && hj.t.sistema === Yi.t.sistema && Math.abs(hj.u[0] * Yi.u[1] - hj.u[1] * Yi.u[0]) < 0.02; })[0];
if (!fj || Wi[Ri.indexOf(fj)]) break;
Wi[Ri.indexOf(fj)] = 1;
var gj = fj.nos[0] === ej ? 1 : 0; $i[cj] = fj.nos[gj]; _i[cj] = fj.pts[gj]; dj = fj;
}
});
var aj = (_i[0].x + _i[1].x) / 2, bj = (_i[0].z + _i[1].z) / 2;
if (D(Ni).some(function (cj) { return aj >= cj.x0 && aj <= cj.x1 && bj >= cj.z0 && bj <= cj.z1; })) return;
Xi.push({ a: [_i[0].x * Ki, _i[0].z * Ki], b: [_i[1].x * Ki, _i[1].z * Ki], m: Math.hypot(_i[1].x - _i[0].x, _i[1].z - _i[0].z) });
});
Xi.sort(function (Yi, Zi) { return Zi.m - Yi.m; }).forEach(function (Yi) {
var Zi = Yi.a, _i = Yi.b, $i = Math.hypot(_i[0] - Zi[0], _i[1] - Zi[1]), aj = J(Yi.m, 2), bj = L(aj, Pi);
if ($i < Math.max(Oi.minPapel, bj + Oi.folgaTexto)) return;
if (_i[0] < Zi[0] - 0.05 || (Math.abs(_i[0] - Zi[0]) <= 0.05 && _i[1] > Zi[1])) { var cj = Zi; Zi = _i; _i = cj; }
var dj = (_i[0] - Zi[0]) / $i, ej = (_i[1] - Zi[1]) / $i, fj = ej, gj = -dj;
for (var hj = 0; hj < Oi.offs.length; hj++) {
var ij = Oi.offs[hj], jj = [Zi[0] + fj * ij, Zi[1] + gj * ij], kj = [_i[0] + fj * ij, _i[1] + gj * ij], lj = (jj[0] + kj[0]) / 2, mj = (jj[1] + kj[1]) / 2;
var nj = [], oj = [];
[[-bj / 2, 0.6], [bj / 2, 0.6], [-bj / 2, 0.8 + Pi * 0.8], [bj / 2, 0.8 + Pi * 0.8]].forEach(function (tj) { nj.push(lj + dj * tj[0] + fj * tj[1]); oj.push(mj + ej * tj[0] + gj * tj[1]); });
var pj = [Math.min.apply(null, nj), Math.min.apply(null, oj), Math.max.apply(null, nj), Math.max.apply(null, oj)];
var qj = ij > 0 ? 1 : -1, rj = [[jj, kj], [[Zi[0] + fj * qj * Oi.soltaExt, Zi[1] + gj * qj * Oi.soltaExt], jj], [[_i[0] + fj * qj * Oi.soltaExt, _i[1] + gj * qj * Oi.soltaExt], kj]];
var sj = !rj.some(function (tj) {
return Li.some(function (uj) { return ha(tj[0], tj[1], [uj[0], uj[1]], [uj[2], uj[3]]); }) ||
Mi.some(function (uj) { return uj.box && ia(tj[0][0], tj[0][1], tj[1][0], tj[1][1], uj.box) && !ia(Zi[0], Zi[1], Zi[0], Zi[1], uj.box) && !ia(_i[0], _i[1], _i[0], _i[1], uj.box); });
}) && !Li.some(function (tj) { return ia(tj[0], tj[1], tj[2], tj[3], [pj[0] - Oi.folga, pj[1] - Oi.folga, pj[2] + Oi.folga, pj[3] + Oi.folga]); }) &&
!Mi.some(function (tj) { return tj.box && tj.box[0] < pj[2] + Oi.folga && tj.box[2] > pj[0] - Oi.folga && tj.box[1] < pj[3] + Oi.folga && tj.box[3] > pj[1] - Oi.folga; }) &&
!Ui.some(function (tj) { return tj[0] < pj[2] + Oi.folga && tj[2] > pj[0] - Oi.folga && tj[1] < pj[3] + Oi.folga && tj[3] > pj[1] - Oi.folga; });
if (!sj) continue;
Ti.push({ x1: Zi[0], y1: Zi[1], x2: _i[0], y2: _i[1], off: ij, s: aj, box: [Math.min(pj[0], jj[0], kj[0], Zi[0], _i[0]), Math.min(pj[1], jj[1], kj[1], Zi[1], _i[1]), Math.max(pj[2], jj[0], kj[0], Zi[0], _i[0]), Math.max(pj[3], jj[1], kj[1], Zi[1], _i[1])] });
Ui.push(pj);
Mi.push({ tipo: "obst", x: lj, y: mj, r: 0, camada: "HID-SIMBOLO", box: pj, id: "cota" + Ti.length, desenhado: true });
rj.forEach(function (tj) { Li.push([tj[0][0], tj[0][1], tj[1][0], tj[1][1]]); });
return;
}
});
return Ti;
}
function ka(Ji) {
var Ki = [], Li = [];
D(Ji.linhas).forEach(function (Mi) { Ki.push(Mi.x1, Mi.x2); Li.push(Mi.y1, Mi.y2); });
D(Ji.simbolos).forEach(function (Mi) { Ki.push(Mi.box[0], Mi.box[2]); Li.push(Mi.box[1], Mi.box[3]); });
D(Ji.textos).forEach(function (Mi) { Ki.push(Mi.box[0], Mi.box[2]); Li.push(Mi.box[1], Mi.box[3]); });
D(Ji.cotas).forEach(function (Mi) { Ki.push(Mi.box[0], Mi.box[2]); Li.push(Mi.box[1], Mi.box[3]); });
return Ki.length ? { x0: Math.min.apply(null, Ki), y0: Math.min.apply(null, Li), x1: Math.max.apply(null, Ki), y1: Math.max.apply(null, Li) } : null;
}
function la(Ji, Ki, Li) {
var Mi = [], Ni = Math.cos(Ji.rotY || 0), Oi = Math.sin(Ji.rotY || 0), Pi = Math.cos(b.vinco * Math.PI / 180);
function Qi(Si, Ti, Ui) { return [Ji.x + Si * Ni + Ui * Oi, Ji.y + Ti, Ji.z - Si * Oi + Ui * Ni]; }
function Ri(Si, Ti, Ui, Vi, Wi) {
var Xi = [], Yi = {}, Zi = [], _i;
for (_i = 0; _i + 2 < Si.length; _i += 3) {
var $i = Qi(Si[_i] + Ui, Si[_i + 1] + Vi, Si[_i + 2] + Wi), aj = Math.round($i[0] * b.quant) + "," + Math.round($i[1] * b.quant) + "," + Math.round($i[2] * b.quant);
if (Yi[aj] == null) { Yi[aj] = Xi.length; Xi.push($i); }
Zi.push(Yi[aj]);
}
var bj = {};
for (_i = 0; _i + 2 < Ti.length; _i += 3) {
var cj = Zi[Ti[_i]], dj = Zi[Ti[_i + 1]], ej = Zi[Ti[_i + 2]]; if (cj === dj || dj === ej || cj === ej) continue;
var fj = Xi[cj], gj = Xi[dj], hj = Xi[ej], ij = [gj[0] - fj[0], gj[1] - fj[1], gj[2] - fj[2]], jj = [hj[0] - fj[0], hj[1] - fj[1], hj[2] - fj[2]];
var kj = ij[1] * jj[2] - ij[2] * jj[1], lj = ij[2] * jj[0] - ij[0] * jj[2], mj = ij[0] * jj[1] - ij[1] * jj[0], nj = Math.sqrt(kj * kj + lj * lj + mj * mj); if (!(nj > 1e-12)) continue;
var oj = [kj / nj, lj / nj, mj / nj], pj = oj[0] * Li[0] + oj[1] * Li[1] + oj[2] * Li[2] > 0;
[[cj, dj], [dj, ej], [ej, cj]].forEach(function (qj) { var rj = qj[0] < qj[1] ? qj[0] + "|" + qj[1] : qj[1] + "|" + qj[0]; (bj[rj] = bj[rj] || { e: qj, fs: [] }).fs.push({ n: oj, fr: pj }); });
}
Object.keys(bj).forEach(function (qj) {
var rj = bj[qj], sj = rj.fs, tj = false;
if (sj.length === 1) tj = sj[0].fr;
else if (sj.length >= 2) tj = sj[0].fr !== sj[1].fr || (sj[0].fr && sj[1].fr && sj[0].n[0] * sj[1].n[0] + sj[0].n[1] * sj[1].n[1] + sj[0].n[2] * sj[1].n[2] < Pi);
if (tj) Mi.push([Xi[rj.e[0]], Xi[rj.e[1]]]);
});
}
D(Ki && Ki.solidos).forEach(function (Si) {
if (Si.forma === "malha") { var Ti = Si.lod && Si.lod[1] && D(Si.lod[1].f).length ? Si.lod[1] : Si; Ri(Ti.v, Ti.f, Si.x || 0, Si.y || 0, Si.z || 0); }
else if (Si.forma === "caixa") {
var Ui = (Si.rot || 0) * Math.PI / 180, Vi = Math.cos(Ui), Wi = Math.sin(Ui), Xi = Si.dx / 2, Yi = Si.dz / 2, Zi = [];
[[-Xi, -Yi], [Xi, -Yi], [Xi, Yi], [-Xi, Yi]].forEach(function (pj) { Zi.push([Si.x + pj[0] * Vi + pj[1] * Wi, Si.z - pj[0] * Wi + pj[1] * Vi]); });
for (var _i = 0; _i < 4; _i++) { var $i = Zi[_i], aj = Zi[(_i + 1) % 4]; Mi.push([Qi($i[0], Si.y, $i[1]), Qi(aj[0], Si.y, aj[1])]); Mi.push([Qi($i[0], Si.y + Si.dy, $i[1]), Qi(aj[0], Si.y + Si.dy, aj[1])]); Mi.push([Qi($i[0], Si.y, $i[1]), Qi($i[0], Si.y + Si.dy, $i[1])]); }
}
else if (Si.forma === "cilindro" && Si.raio > 0) {
var bj = b.ladosCirc, cj = Si.eixo || "y", dj = Si.altura || 0;
for (var ej = 0; ej < bj; ej++) {
var fj = ej / bj * Math.PI * 2, gj = (ej + 1) / bj * Math.PI * 2;
[0, dj].forEach(function (pj) {
function qj(rj) { var sj = Math.cos(rj) * Si.raio, tj = Math.sin(rj) * Si.raio; return cj === "x" ? Qi(Si.x + pj, Si.y + sj, Si.z + tj) : cj === "z" ? Qi(Si.x + sj, Si.y + tj, Si.z + pj) : Qi(Si.x + sj, Si.y + pj, Si.z + tj); }
Mi.push([qj(fj), qj(gj)]);
});
}
if (Li) {
var hj = Qi(0, 0, 0), ij = cj === "x" ? Qi(1, 0, 0) : cj === "z" ? Qi(0, 0, 1) : Qi(0, 1, 0), jj = [ij[0] - hj[0], ij[1] - hj[1], ij[2] - hj[2]];
var kj = jj[1] * Li[2] - jj[2] * Li[1], lj = jj[2] * Li[0] - jj[0] * Li[2], mj = jj[0] * Li[1] - jj[1] * Li[0], nj = Math.sqrt(kj * kj + lj * lj + mj * mj);
if (nj > 0.02) { var oj = Qi(Si.x, Si.y, Si.z); [Si.raio / nj, -Si.raio / nj].forEach(function (pj) { var qj = [oj[0] + kj * pj, oj[1] + lj * pj, oj[2] + mj * pj]; Mi.push([qj, [qj[0] + jj[0] * dj, qj[1] + jj[1] * dj, qj[2] + jj[2] * dj]]); }); }
}
}
});
return Mi;
}
function ma(Ji, Ki) {
if (!Ki || !Ki.sis) return false;
var Li = E(Ji);
if (Lb.test(Li)) return false;
if (/^hid-(tubo|conexao|sn-|tg-)/.test(Li)) return true;
var Mi = {}; D(Ki.sis).forEach(function (Ti) { Mi[Ti] = 1; });
var Ni = d("HidFamilias", "./hidfamilias.js"), Oi = null; try { Oi = Ni && Ni.porId ? Ni.porId(Li) : null; } catch (Ti) { Oi = null; }
if (Oi) {
if (Oi.categoria === "loucas" || Oi.categoria === "mobiliario") return false;
var Pi = D(Oi.sistemas).filter(function (Ti) { return Ti !== "eletrica"; });
return Pi.length > 0 && !Pi.some(function (Ti) { return Mi[Ti]; });
}
var Qi = d("HidBiblioteca", "./biminstbiblioteca.js"), Ri = null, Si = null;
try { Ri = Qi && Qi.familia ? Qi.familia(Li) : null; Si = Ri && Qi.catSeletor ? Qi.catSeletor(Ri) : null; } catch (Ti) { Si = null; }
return Si === "conexao" || Si === "acessorio";
}
var na = { sifao: 1, bolsa: 1 };
function oa(Ji) { var Ki = D(Ji && Ji.partes); return Ki.length > 0 && Ki.every(function (Li) { return na[Li]; }); }
function pa(Ji) {
var Ki = { x0: Infinity, x1: -Infinity, y1: -Infinity, z0: Infinity, z1: -Infinity, caixa: false }, Li = D(Ji && Ji.solidos), Mi = Li.filter(function (Oi) { return !Oi.acessorio; });
if (!Mi.length) Mi = Li;
function Ni(Oi, Pi, Qi) { if (Oi < Ki.x0) Ki.x0 = Oi; if (Oi > Ki.x1) Ki.x1 = Oi; if (Qi < Ki.z0) Ki.z0 = Qi; if (Qi > Ki.z1) Ki.z1 = Qi; if (Pi > Ki.y1) Ki.y1 = Pi; }
Mi.forEach(function (Oi) {
if (D(Oi.partes).indexOf("caixa") >= 0) Ki.caixa = true;
if (Oi.forma === "malha") { var Pi = D(Oi.v); for (var Qi = 0; Qi + 2 < Pi.length; Qi += 3) Ni(Pi[Qi] + (Oi.x || 0), Pi[Qi + 1] + (Oi.y || 0), Pi[Qi + 2] + (Oi.z || 0)); }
else if (Oi.forma === "caixa") { var Ri = (Oi.rot || 0) * Math.PI / 180, Si = Math.cos(Ri), Ti = Math.sin(Ri);
[[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (Ui) { var Vi = Ui[0] * Oi.dx / 2, Wi = Ui[1] * Oi.dz / 2; Ni(Oi.x + Vi * Si + Wi * Ti, Oi.y + Oi.dy, Oi.z - Vi * Ti + Wi * Si); }); }
else if (Oi.forma === "cilindro" && Oi.raio > 0) { Ni(Oi.x - Oi.raio, Oi.y + (Oi.altura || 0), Oi.z - Oi.raio); Ni(Oi.x + Oi.raio, Oi.y + (Oi.altura || 0), Oi.z + Oi.raio); }
});
return isFinite(Ki.x0) && Ki.x1 - Ki.x0 > 1e-3 && Ki.z1 - Ki.z0 > 1e-3 ? Ki : null;
}
function qa(Ji, Ki) {
if (E(Ji.famId) === "hid-hidrometro") { var Li = d("HidHidrometro", "./hidhidrometro.js"); return Li && Li.simboloPlanta ? Li.simboloPlanta(Ji, Ki) : null; }
var Mi = E(Ji.famId), Ni = /bacia|bide/.test(Mi) ? "bacia" : /mictorio/.test(Mi) ? "mictorio" : /pia/.test(Mi) ? "pia" : /tanque/.test(Mi) ? "tanque" : /chuveiro|ducha/.test(Mi) ? "chuveiro" : /banheira/.test(Mi) ? "banheira" : /lavatorio|cuba|bebedouro/.test(Mi) ? "lavatorio" : /torneira|misturador/.test(Mi) ? "torneira" : null;
if (!Ni || b.loucaSimbolica === false) return null;
var Oi = pa(Ki); if (!Oi) return null;
var Pi = b.loucaSimb, Qi = [], Ri = Math.cos(Ji.rotY || 0), Si = Math.sin(Ji.rotY || 0), Ti = Oi.y1, Ui = Oi.x1 - Oi.x0, Vi = Oi.z1 - Oi.z0, Wi = (Oi.x0 + Oi.x1) / 2;
function Xi(vj, wj) { return [Ji.x + vj * Ri + wj * Si, Ji.y + Ti, Ji.z - vj * Si + wj * Ri]; }
function Yi(vj, wj) { for (var xj = 0; xj + 1 < vj.length; xj++) Qi.push([Xi(vj[xj][0], vj[xj][1]), Xi(vj[xj + 1][0], vj[xj + 1][1])]); if (wj && vj.length > 2) Qi.push([Xi(vj[vj.length - 1][0], vj[vj.length - 1][1]), Xi(vj[0][0], vj[0][1])]); }
function Zi(vj, wj, xj, yj, zj, Aj) { var Bj = [], Cj = Pi.lados, Dj = zj == null ? 0 : zj, Ej = Aj == null ? Math.PI * 2 : Aj; for (var Fj = 0; Fj <= Cj; Fj++) { var Gj = Dj + (Ej - Dj) * Fj / Cj; Bj.push([vj + xj * Math.cos(Gj), wj + yj * Math.sin(Gj)]); } Yi(Bj, false); return Bj; }
function _i(vj, wj, xj, yj, zj) {
zj = Math.max(0, Math.min(zj, (xj - vj) / 2, (yj - wj) / 2)); var Aj = [], Bj = [[xj - zj, yj - zj, 0], [vj + zj, yj - zj, Math.PI / 2], [vj + zj, wj + zj, Math.PI], [xj - zj, wj + zj, Math.PI * 1.5]];
Bj.forEach(function (Cj) { for (var Dj = 0; Dj <= Pi.ladosCanto; Dj++) { var Ej = Cj[2] + Math.PI / 2 * Dj / Pi.ladosCanto; Aj.push([Cj[0] + zj * Math.cos(Ej), Cj[1] + zj * Math.sin(Ej)]); } });
Yi(Aj, true);
}
var $i = Math.min(Ui, Vi), aj = Math.max(Pi.raloMin, $i * Pi.ralo);
if (Ni === "bacia") {
var bj = Oi.caixa ? Pi.caixaBacia : Pi.espelhoBacia, cj = Oi.z0 + Vi * bj;
_i(Wi - Ui * Pi.caixaLarg / 2, Oi.z0, Wi + Ui * Pi.caixaLarg / 2, cj, $i * Pi.canto);
var dj = cj - Vi * Pi.sobreCaixa, ej = (dj + Oi.z1) / 2, fj = (Oi.z1 - dj) / 2;
Zi(Wi, ej, Ui / 2, fj);
Zi(Wi, ej + Vi * Pi.aberturaDesloc, Ui / 2 * Pi.abertura, fj * Pi.abertura);
} else if (Ni === "mictorio") {
var gj = Oi.z1 - Ui / 2 > Oi.z0 ? Oi.z1 - Ui / 2 : (Oi.z0 + Oi.z1) / 2, hj = Oi.z1 - gj;
Yi([[Oi.x1, gj], [Oi.x1, Oi.z0], [Oi.x0, Oi.z0], [Oi.x0, gj]], false); Zi(Wi, gj, Ui / 2, hj, 0, Math.PI);
Zi(Wi, gj, Ui / 2 * Pi.concha, hj * Pi.concha, 0, Math.PI); Yi([[Wi - Ui / 2 * Pi.concha, gj], [Wi + Ui / 2 * Pi.concha, gj]], false);
Zi(Wi, gj + hj * 0.3, aj, aj);
} else if (Ni === "lavatorio") {
_i(Oi.x0, Oi.z0, Oi.x1, Oi.z1, $i * Pi.canto);
var ij = Oi.z0 + Vi * Pi.cubaCentro; Zi(Wi, ij, Ui * Pi.cubaLarg / 2, Vi * Pi.cubaProf / 2); Zi(Wi, ij, aj, aj);
Zi(Wi, Oi.z0 + Vi * Pi.torneira, aj * 1.3, aj * 1.3); Yi([[Wi, Oi.z0 + Vi * Pi.torneira + aj * 1.3], [Wi, ij - Vi * Pi.cubaProf / 2]], false);
} else if (Ni === "pia" || Ni === "tanque" || Ni === "banheira") {
_i(Oi.x0, Oi.z0, Oi.x1, Oi.z1, $i * Pi.cantoReto);
var jj = $i * (Ni === "banheira" ? Pi.abaBanheira : Pi.aba), kj = Ni === "pia" ? Math.min(Ui - 2 * jj, Pi.cubaPia) : Ui - 2 * jj;
var lj = Oi.z0 + jj * (Ni === "pia" ? 2 : 1.6), mj = Oi.z1 - jj;
_i(Wi - kj / 2, lj, Wi + kj / 2, mj, $i * Pi.canto);
var nj = Ni === "banheira" ? Wi - kj / 2 + aj * 3 : Wi, oj = Ni === "banheira" ? (lj + mj) / 2 : lj + (mj - lj) * Pi.raloPos;
Zi(nj, oj, aj, aj);
if (Ni === "tanque") for (var pj = 1; pj <= Pi.frisos; pj++) { var qj = mj - (mj - lj) * Pi.frisoFaixa * pj / (Pi.frisos + 1); Yi([[Wi - kj / 2 + jj, qj], [Wi + kj / 2 - jj, qj]], false); }
if (Ni !== "banheira") { Zi(Wi, Oi.z0 + jj, aj * 1.3, aj * 1.3); }
} else if (Ni === "chuveiro") {
var rj = Math.max(Pi.crivoMin, Math.min(Ui, Vi) / 2), sj = Oi.z1 - rj, tj = rj * Math.SQRT1_2;
Zi(Wi, sj, rj, rj); Yi([[Wi - tj, sj - tj], [Wi + tj, sj + tj]], false); Yi([[Wi - tj, sj + tj], [Wi + tj, sj - tj]], false);
Yi([[Wi, Oi.z0], [Wi, sj - rj]], false);
} else {
var uj = Math.max(Pi.raloMin, $i / 2); Zi(Wi, Oi.z0 + uj, uj, uj); Yi([[Wi, Oi.z0 + uj], [Wi, Oi.z1]], false);
}
return Qi;
}
function ra(Ji) { return Math.round(Ji * 1e4) / 1e4; }
function sa(Ji, Ki) {
var Li = [], Mi = [], Ni = Math.cos(Ji.rotY || 0), Oi = Math.sin(Ji.rotY || 0);
function Pi(Ri, Si, Ti) { Li.push(ra(Ji.x + Ri * Ni + Ti * Oi), ra(Ji.y + Si), ra(Ji.z - Ri * Oi + Ti * Ni)); return Li.length / 3 - 1; }
function Qi(Ri, Si) {
var Ti = Ri.length, Ui, Vi = Ri.map(function (Yi) { return Pi(Yi[0], Yi[1], Yi[2]); }), Wi = Si.map(function (Yi) { return Pi(Yi[0], Yi[1], Yi[2]); });
for (Ui = 1; Ui + 1 < Ti; Ui++) { Mi.push(Vi[0], Vi[Ui], Vi[Ui + 1], Wi[0], Wi[Ui + 1], Wi[Ui]); }
for (Ui = 0; Ui < Ti; Ui++) { var Xi = (Ui + 1) % Ti; Mi.push(Vi[Ui], Vi[Xi], Wi[Xi], Vi[Ui], Wi[Xi], Wi[Ui]); }
}
D(Ki && Ki.solidos).forEach(function (Ri) {
if (Ri.forma === "malha") {
var Si = Ri.lod && Ri.lod[1] && D(Ri.lod[1].f).length ? Ri.lod[1] : Ri, Ti = Li.length / 3, Ui;
for (Ui = 0; Ui + 2 < Si.v.length; Ui += 3) Pi(Si.v[Ui] + (Ri.x || 0), Si.v[Ui + 1] + (Ri.y || 0), Si.v[Ui + 2] + (Ri.z || 0));
for (Ui = 0; Ui < Si.f.length; Ui++) Mi.push(Ti + Si.f[Ui]);
} else if (Ri.forma === "caixa") {
var Vi = (Ri.rot || 0) * Math.PI / 180, Wi = Math.cos(Vi), Xi = Math.sin(Vi), Yi = Ri.dx / 2, Zi = Ri.dz / 2;
var _i = [[-Yi, -Zi], [Yi, -Zi], [Yi, Zi], [-Yi, Zi]].map(function (ij) { return [Ri.x + ij[0] * Wi + ij[1] * Xi, Ri.z - ij[0] * Xi + ij[1] * Wi]; });
Qi(_i.map(function (ij) { return [ij[0], Ri.y, ij[1]]; }), _i.map(function (ij) { return [ij[0], Ri.y + Ri.dy, ij[1]]; }));
} else if (Ri.forma === "cilindro" && Ri.raio > 0) {
var $i = b.ladosCirc, aj = Ri.eixo || "y", bj = Ri.altura || 0, cj = [], dj = [];
for (var ej = 0; ej < $i; ej++) {
var fj = ej / $i * Math.PI * 2, gj = Math.cos(fj) * Ri.raio, hj = Math.sin(fj) * Ri.raio;
[[cj, 0], [dj, bj]].forEach(function (ij) { ij[0].push(aj === "x" ? [Ri.x + ij[1], Ri.y + gj, Ri.z + hj] : aj === "z" ? [Ri.x + gj, Ri.y + hj, Ri.z + ij[1]] : [Ri.x + gj, Ri.y + ij[1], Ri.z + hj]); });
}
Qi(cj, dj);
}
});
return { pos: Li, idx: Mi };
}
function ta(Ji, Ki, Li, Mi, Ni, Oi) {
var Pi = [], Qi = !!(Ni && D(Ni.sis).indexOf("esgoto") < 0);
if (typeof Ki !== "function") return Pi;
D(Ji && Ji.familias).forEach(function (Ri) {
if (!Mi(Ri)) return;
var Si = null; try { Si = Ki(Ri.famId, Ri.tipoId, Ri.inst || {}); } catch (Yi) { Si = null; }
if (!Si || !Si.ok) return;
var Ti = { solidos: D(Si.solidos).filter(function (Yi) { return !(Qi && oa(Yi)); }) }, Ui = sa(Ri, Ti); if (!Ui.idx.length) return;
for (var Vi = 1; Vi < Ui.pos.length; Vi += 3) if (Ui.pos[Vi] > Oi) return;
var Wi = E(Ri.famId), Xi = []; la(Ri, Ti, Li).forEach(function (Yi) { Yi.forEach(function (Zi) { Xi.push(ra(Zi[0]), ra(Zi[1]), ra(Zi[2])); }); });
Pi.push({ tipo: Wi === "hid-misturador-embutir" ? "metal" : /reserv|caixa-?d.?agua|cisterna/i.test(Wi) ? "reservatorio" : Lb.test(Wi) || !/^hid-/.test(Wi) ? "louca" : "caixa", pos: Ui.pos, idx: Ui.idx, linhas: Xi });
});
return Pi;
}
function ua(Ji) {
var Ki = Ji.pl.length, Li = [], Mi = [], Ni = [], Oi;
[Ji.y0, Ji.y1].forEach(function (Ui) { Ji.pl.forEach(function (Vi) { Li.push(ra(Vi[0]), ra(Ui), ra(Vi[1])); }); });
for (Oi = 1; Oi + 1 < Ki; Oi++) Mi.push(0, Oi, Oi + 1, Ki, Ki + Oi + 1, Ki + Oi);
function Pi(Ui, Vi) { [Ui, Vi].forEach(function (Wi) { Ni.push(Li[Wi * 3], Li[Wi * 3 + 1], Li[Wi * 3 + 2]); }); }
for (Oi = 0; Oi < Ki; Oi++) { var Qi = (Oi + 1) % Ki; if (Oi !== Ji.junta) { Mi.push(Oi, Qi, Ki + Qi, Oi, Ki + Qi, Ki + Oi); Pi(Oi, Qi); Pi(Ki + Oi, Ki + Qi); } Pi(Oi, Ki + Oi); }
var Ri = Mi.slice(0, 0), Si = Ji.pl.map(function (Ui, Vi) { var Wi = Ji.pl[(Vi + 1) % Ki]; return Math.sqrt((Wi[0] - Ui[0]) * (Wi[0] - Ui[0]) + (Wi[1] - Ui[1]) * (Wi[1] - Ui[1])); }), Ti = Math.min.apply(null, Si);
for (Oi = 1; Oi + 1 < Ki; Oi++) Ri.push(Ki, Ki + Oi + 1, Ki + Oi);
Si.forEach(function (Ui, Vi) { if (Vi !== Ji.junta && Ui <= Ti * 1.5) { var Wi = (Vi + 1) % Ki; Ri.push(Vi, Wi, Ki + Wi, Vi, Ki + Wi, Ki + Vi); } });
return [{ tipo: "parede", pos: Li, idx: Mi, linhas: Ni }, { tipo: "borda", pos: Li, idx: Ri, linhas: [] }];
}
function va(Ji) {
var Ki = {}; D(Ji && Ji.ligacoes).forEach(function (Li) { if (Li && Li.tipo === "aparelho" && Li.alvo != null) Ki[n().famDoPonto(Li.alvo)] = 1; });
return function (Li) { return Lb.test(E(Li.famId)) || /^hid-/.test(E(Li.famId)) || !!Ki[String(Li.id)]; };
}
function wa(Ji, Ki, Li, Mi, Ni) {
var Oi = [];
if (typeof Ki !== "function") return Oi;
var Pi = !!(Ni && D(Ni.sis).indexOf("esgoto") < 0);
D(Ji && Ji.familias).forEach(function (Qi) {
if (Mi && !Mi(Qi)) return;
var Ri = null; try { Ri = Ki(Qi.famId, Qi.tipoId, Qi.inst || {}); } catch (Wi) { Ri = null; }
if (!Ri || !Ri.ok) return;
if (Pi && D(Ri.solidos).some(oa)) { var Si = {}; for (var Ti in Ri) if (Object.prototype.hasOwnProperty.call(Ri, Ti)) Si[Ti] = Ri[Ti]; Si.solidos = D(Ri.solidos).filter(function (Wi) { return !oa(Wi); }); Ri = Si; }
var Ui = Li && Math.abs(Li[0]) < 1e-9 && Math.abs(Li[2]) < 1e-9 && Li[1] > 0, Vi = Ui && (Lb.test(E(Qi.famId)) || E(Qi.famId) === "hid-hidrometro") ? qa(Qi, Ri) : null;
(Vi && Vi.length ? Vi : la(Qi, Ri, Li)).forEach(function (Wi) { Oi.push(Wi); });
});
return Oi;
}
function xa(Ji, Ki, Li) {
var Mi = [], Ni = [], Oi = Fa(Ji, Ki, Li, null);
Ki.forEach(function (Ti) { Mi.push(Ti.p1.x, Ti.p2.x); Ni.push(Ti.p1.z, Ti.p2.z); });
var Pi = Ji.cfg && Ji.cfg.arquitetura === false ? { paredes: [], loucas: [] } : eb(Oi, Mi, Ni);
Pi.paredes.forEach(function (Ti) { Ti.pts.forEach(function (Ui) { Mi.push(Ui[0]); Ni.push(Ui[1]); }); });
if (Pi.extensao) { Mi.push(Pi.extensao.x0, Pi.extensao.x1); Ni.push(Pi.extensao.z0, Pi.extensao.z1); }
var Qi = Math.max.apply(null, Mi) - Math.min.apply(null, Mi), Ri = Math.max.apply(null, Ni) - Math.min.apply(null, Ni), Si = ya(Oi, Ki, Li, Qi, Ri);
if (Si) return { W: Si.x1 - Si.x0, H: Si.z1 - Si.z0, ctx: Pi, xs: [Si.x0, Si.x1], zs: [Si.z0, Si.z1], recorte: Si, total: { xs: Mi, zs: Ni, W: Qi, H: Ri } };
return { W: Qi, H: Ri, ctx: Pi, xs: Mi, zs: Ni };
}
function ya(Ji, Ki, Li, Mi, Ni) {
if (!(Ji.cfg && Ji.cfg.ampliacao === true) || !Ki.length || !(Mi > 0 && Ni > 0)) return null;
var Oi = b.amp, Pi = [], Qi = [];
Ki.forEach(function (Xi) { Pi.push(Xi.p1.x, Xi.p2.x); Qi.push(Xi.p1.z, Xi.p2.z); });
var Ri = Math.min.apply(null, Pi) - Oi.folga, Si = Math.max.apply(null, Pi) + Oi.folga, Ti = Math.min.apply(null, Qi) - Oi.folga, Ui = Math.max.apply(null, Qi) + Oi.folga;
D(Ji.ambientes).forEach(function (Xi) {
if (!(Xi && isFinite(Xi.x0) && isFinite(Xi.x1) && isFinite(Xi.z0) && isFinite(Xi.z1))) return;
var Yi = true; try { Yi = Ub(Ji, Xi, Li); } catch (Zi) { Yi = true; }
if (Yi && Xi.x1 >= Ri && Xi.x0 <= Si && Xi.z1 >= Ti && Xi.z0 <= Ui) { Ri = Math.min(Ri, Xi.x0 - Oi.borda); Si = Math.max(Si, Xi.x1 + Oi.borda); Ti = Math.min(Ti, Xi.z0 - Oi.borda); Ui = Math.max(Ui, Xi.z1 + Oi.borda); }
});
if (Si - Ri < Oi.minLado) { var Vi = (Ri + Si) / 2; Ri = Vi - Oi.minLado / 2; Si = Vi + Oi.minLado / 2; }
if (Ui - Ti < Oi.minLado) { var Wi = (Ti + Ui) / 2; Ti = Wi - Oi.minLado / 2; Ui = Wi + Oi.minLado / 2; }
if ((Si - Ri) * (Ui - Ti) > Oi.fracMax * Mi * Ni) return null;
return { x0: Ri, x1: Si, z0: Ti, z1: Ui };
}
function za(Ji) {
var Ki = Ji && Ji.ctx && Ji.ctx.arq, Li = b.folgaRegiao, Mi;
if (!Ki || !Ji.xs.length) return null;
Mi = { x0: Math.min.apply(null, Ji.xs) - Li, x1: Math.max.apply(null, Ji.xs) + Li, z0: Math.min.apply(null, Ji.zs) - Li, z1: Math.max.apply(null, Ji.zs) + Li };
return D(Ki.paredes).concat(D(Ki.pilares), D(Ki.moveis)).some(function (Ni) { return D(Ni && Ni.pts).some(function (Oi) { return Oi[0] < Mi.x0 || Oi[0] > Mi.x1 || Oi[1] < Mi.z0 || Oi[1] > Mi.z1; }); }) ? Mi : null;
}
function Aa(Ji, Ki) { return !Ji ? Ki : D(Ki).filter(function (Li) { return !(isFinite(Li.x) && isFinite(Li.z)) || (Li.x >= Ji.x0 && Li.x <= Ji.x1 && Li.z >= Ji.z0 && Li.z <= Ji.z1); }); }
function Ba() { return d("HidParedes", "./hidparedes.js"); }
function Ca(Ji, Ki) { return Ba().contornoUniao(Ji, Ki); }
function Da(Ji, Ki, Li) {
Ji._nClip = (Ji._nClip || 0) + 1; var Mi = "hidclip-" + String(Ge && Ge.id || "f").replace(/[^\w-]/g, "_") + "-" + Ji._nClip;
var Ni = Li ? '<rect x="' + G(Ki[0][0]) + '" y="' + G(Ki[0][1]) + '" width="' + G(Ki[2][0] - Ki[0][0]) + '" height="' + G(Ki[2][1] - Ki[0][1]) + '"/>' : '<polygon points="' + Ki.map(function (Oi) { return G(Oi[0]) + "," + G(Oi[1]); }).join(" ") + '"/>';
Ji.add('<clipPath id="' + Mi + '">' + Ni + '</clipPath><g clip-path="url(#' + Mi + ')">');
}
function Ea(Ji, Ki) {
var Li = Ki.exts.filter(function (hj) { return hj && hj.recorte; }); if (!Li.length) return null;
var Mi = b.amp, Ni = Ji.geo.area, Oi = Li[0].total, Pi = Ki.pv, Qi = null, Ri;
var Si = Math.min.apply(null, Oi.xs), Ti = Math.max.apply(null, Oi.xs), Ui = Math.min.apply(null, Oi.zs), Vi = Math.max.apply(null, Oi.zs), Wi = Ti - Si, Xi = Vi - Ui;
for (Ri = 0; Ri < Mi.escalasChave.length && !Qi; Ri++) { var Yi = 1000 / Mi.escalasChave[Ri]; if (Wi * Yi + 2 * b.folgaVista <= Ni.w * Mi.fracW && Xi * Yi + b.titulo + b.folgaVista <= Ni.h * Mi.fracH) Qi = Mi.escalasChave[Ri]; }
Qi = Qi || Mi.escalasChave[Mi.escalasChave.length - 1];
var Zi = 1000 / Qi, _i = "PLANTA-CHAVE - " + E(Pi.nome).toUpperCase(), $i = "ESC 1:" + Qi + " - situação das ampliações", aj = [], bj = {};
void bj; Li.forEach(function (hj) { var ij = { x0: hj.recorte.x0, x1: hj.recorte.x1, z0: hj.recorte.z0, z1: hj.recorte.z1 }, jj = true;
while (jj) { jj = false; for (var kj = 0; kj < aj.length; kj++) { var lj = aj[kj]; if (lj.x0 <= ij.x1 && lj.x1 >= ij.x0 && lj.z0 <= ij.z1 && lj.z1 >= ij.z0) { ij = { x0: Math.min(ij.x0, lj.x0), x1: Math.max(ij.x1, lj.x1), z0: Math.min(ij.z0, lj.z0), z1: Math.max(ij.z1, lj.z1) }; aj.splice(kj, 1); jj = true; break; } } }
aj.push(ij); });
var cj = Li[0].ctx, dj = [];
if (cj.arq) D(cj.arq.paredes).concat(D(cj.arq.pilares)).forEach(function (hj) { if (hj && hj.pts) dj.push(hj.pts); });
else { try { db(Ji.modelo && Ji.modelo.estado, Pi).forEach(function (hj) { dj.push(hj.pts); }); } catch (hj) { dj = []; } }
var ej = []; if (!dj.length) { try { var fj = a.CadAmbientesUI; ej = (fj && fj.paredesRef ? D(fj.paredesRef()) : []).filter(function (hj) { return Math.abs(F(hj.base, 0) - F(Pi.cota, 0)) <= g().K.tolPiso_m + 0.05; }); } catch (hj) { ej = []; } }
var gj = Ji.AP.largTexto ? Math.max(R(_i, Ji.geo), Ji.AP.largTexto($i, Xa().E.T.nota || 2.5)) : 0;
return { tipo: "chave", titulo: _i, escala: Qi, w: Math.max(Wi * Zi, gj) + b.folgaVista * 2, h: Xi * Zi + b.titulo + b.folgaVista,
desenhar: function (hj, ij, jj, kj) {
var lj = ij + b.folgaVista - Si * Zi, mj = jj + b.folgaVista - Ui * Zi, nj = function (oj) { return [oj[0] * Zi + lj, oj[1] * Zi + mj]; };
hj._tituloMaxW = Math.max(Wi * Zi, gj) + b.folgaVista; W(hj, ij + b.folgaVista, jj + Xi * Zi + b.folgaVista * 1.5, _i, $i); hj._tituloMaxW = null;
dj.forEach(function (oj) { hj.add('<polygon points="' + oj.map(nj).map(function (pj) { return G(pj[0]) + "," + G(pj[1]); }).join(" ") + '" fill="' + Mi.preenchChave + '" stroke="none" data-cam="HID-CONTEXTO"/>'); });
Ca(dj, null).forEach(function (oj) { var pj = nj(oj[0]), qj = nj(oj[1]); hj.linha(pj[0], pj[1], qj[0], qj[1], "HID-CONTEXTO"); });
ej.forEach(function (oj) { var pj = nj([oj.a.x, oj.a.z]), qj = nj([oj.b.x, oj.b.z]); hj.linha(pj[0], pj[1], qj[0], qj[1], "HID-CONTEXTO"); });
aj.forEach(function (oj, pj) {
var qj = nj([oj.x0, oj.z0]), rj = nj([oj.x1, oj.z1]);
hj.add('<rect x="' + G(qj[0]) + '" y="' + G(qj[1]) + '" width="' + G(rj[0] - qj[0]) + '" height="' + G(rj[1] - qj[1]) + '" fill="none" stroke="' + Mi.corChave + '" stroke-width="0.35" stroke-dasharray="2 1" data-cam="HID-CHAMADA"/>');
hj.texto(qj[0], qj[1] - 1.2, "AMPLIAÇÃO" + (aj.length > 1 ? " " + (pj + 1) : ""), 2.5, { cor: Mi.corChave });
});
} };
}
function Fa(Ji, Ki, Li, Mi) { var Ni = {}; for (var Oi in Ji) if (Object.prototype.hasOwnProperty.call(Ji, Oi)) Ni[Oi] = Ji[Oi]; Ni.trs = Ki; Ni.pv = Li; if (Mi) Ni.sis = Mi; return Ni; }
function Ga(Ji, Ki) {
var Li = {}, Mi = Ji.cfg && Ji.cfg.vistasPav;
if (Mi && Ki && Mi[Ki.nome]) D(Mi[Ki.nome]).forEach(function (Oi) { Li[E(Oi)] = 1; });
var Ni = d("BimEdit", "./bimedit.js");
try { D(Ni && Ni.niveisAtuais ? Ni.niveisAtuais() : []).forEach(function (Oi) { if (Oi && Oi.id != null && Ki && isFinite(+Oi.elevacao) && Math.abs(+Oi.elevacao - Ki.cota) < b.tolVista) Li["d2p-" + String(Oi.id).replace(/[^\w-]/g, "_")] = 1; }); } catch (Oi) { }
return Li;
}
function Ha(Ji, Ki) {
var Li = Ji.cfg && Ji.cfg.escalasTela, Mi = Li ? +Li[E(Ki)] : NaN;
if (!(Mi > 0)) { try { var Ni = a.Bim2D, Oi = Ni && Ni.estilo ? Ni.estilo(E(Ki)) : null; Mi = Oi ? +Oi.escala : NaN; } catch (Pi) { Mi = NaN; } }
return Mi > 0 ? Mi : b.escalaTela;
}
function Ia(Ji, Ki, Li, Mi) {
var Ni = {}, Oi = Ji.modelo && Ji.modelo.estado, Pi = d("HidEtiquetas", "./hidetiquetas.js");
if (!Oi || !Pi || !Pi.alvosDaVista || (Ji.cfg && Ji.cfg.etiquetasTela === false)) return Ni;
var Qi = Ga(Ji, Li); if (!Object.keys(Qi).length) return Ni;
var Ri = D(Oi.identificadores).filter(function (Wi) { return Wi && /^tubo:/.test(E(Wi.param)) && Qi[E(Wi.vista)]; });
if (!Ri.length) return Ni;
var Si = {}; Pi.alvosDaVista(Oi, { yFundo: -Infinity, yCorte: Infinity, yTopo: Infinity }, { compMin: 0, prumadas: false }).tubos.forEach(function (Wi) { Si[Wi.id] = Wi; });
var Ti = {}; D(Ki).forEach(function (Wi) { Ti[Wi.id] = 1; });
var Ui = Mi / 1000, Vi = 1000 / Mi;
Ri.forEach(function (Wi) {
var Xi = Si[E(Wi.alvo)]; if (!Xi || !Ti[Xi.id] || Xi.L < 1e-6) return;
var Yi = Pi.textoItem(Oi, Wi.alvo, Wi.param); if (!Yi || Yi === "?") return;
var Zi = Pi.posicao(Xi, Ui, Yi);
var _i = Mi / Ha(Ji, Wi.vista);
Ni[Xi.id] = { s: Yi, x: (Zi.x + F(Wi.dx, 0) * _i) * Vi, y: (Zi.y + F(Wi.dy, 0) * _i) * Vi, mx: Xi.x * Vi, my: Xi.y * Vi, ch: Wi.ch ? 1 : 0 };
});
return Ni;
}
function Ja(Ji, Ki, Li, Mi, Ni) {
var Oi = Ji.modelo && Ji.modelo.estado, Pi = d("HidEtiquetas", "./hidetiquetas.js");
if ((Ki !== "esgoto" && Ki !== "pluvial") || !Oi || !Pi || !Pi.cotasFundo || (Ji.cfg && Ji.cfg.cotaFundo === false)) return [];
var Qi = D(Ji.rede && Ji.rede.ligacoes).filter(function (Ti) { return Ti && Ti.tipo === "peca"; }).map(function (Ti) { return { x: Ti.x, z: Ti.z }; });
var Ri = Li.base != null ? Li.base : Li.cota - b.cortePiso, Si = Li.sup != null ? Li.sup : Li.topo;
return Pi.cotasFundo(Oi, { yFundo: Ri, yCorte: Si, yTopo: Si, k: Mi / 1000 }, { piso: Li.cota, mudancas: true, caixas: Qi, tolInc: b.cfTolInc, deduplicar: b.cfDedup }).filter(function (Ti) { return Ti.sistema === Ki && (Ni || !La(Ji, Ki, Li, Ti)); })
.filter(function (Ti, Ui, Vi) { return Ni || Ti.caixa || !Vi.some(function (Wi) { return Wi.caixa && Math.abs(Wi.cf - Ti.cf) < b.cfTolCaixa && Math.hypot(Wi.x - Ti.x, Wi.y - Ti.y) < b.cfDedup; }); });
}
function Ka(Ji, Ki) { var Li = []; Object.keys(Ji.cfSalas || {}).forEach(function (Mi) { if (Mi.split("|")[1] === String(Ki.cota)) Li = Li.concat(Ji.cfSalas[Mi]); }); return Li; }
function La(Ji, Ki, Li, Mi) { return D(Ji.cfSalas && Ji.cfSalas[Ki + "|" + Li.cota]).some(function (Ni) { return Mi.x >= Ni.x0 && Mi.x <= Ni.x1 && Mi.y >= Ni.z0 && Mi.y <= Ni.z1; }); }
function Ma(Ji, Ki) { return !!Ji && Bc.test(E(Ji.famId)) && Ji.y - Ki.cota > b.reserv.acimaPiso; }
function Na(Ji, Ki) {
var Li = Ji.folhaResv ? D(Ji.modelo && Ji.modelo.estado && Ji.modelo.estado.familias).filter(function (Oi) { return Ma(Oi, Ki); }).map(function (Oi) { return E(Oi.id); }) : [];
function Mi(Oi) { return Li.some(function (Pi) { var Qi = jf(Oi, Pi); return Qi ? Qi !== "coluna" : new RegExp("^bar-" + hf(Pi) + "-rg-").test(Oi); }); }
var Ni = { caixas: Li, tubo: function (Oi) { return Li.length > 0 && Mi(E(Oi.id)); },
acess: function (Oi) { return Li.length > 0 && Mi(E(Oi.id)) && Oi.centro.y - Ki.cota > b.reserv.acimaPiso; },
ponto: function (Oi) { return Li.indexOf(E(Oi.famInst)) >= 0; } };
Ni.uids = !Li.length ? [] : D(Ji.rede && Ji.rede.trechos).filter(Ni.tubo).concat(D(Ji.rede && Ji.rede.acessorios).filter(Ni.acess), D(Ji.rede && Ji.rede.conexoes).filter(function (Oi) { var Pi = D(Oi.ramos).filter(function (Qi) { return Qi != null; }); return Pi.length > 0 && Pi.every(function (Qi) { return Mi(E(Qi)); }); })).map(function (Oi) { return "edit:" + Oi.id; });
return Ni;
}
function Oa(Ji) {
var Ki = g().K.tolPiso_m, Li = Math.min(Ji.base != null ? Ji.base : Ji.cota, Ji.cota) - Ki, Mi = Math.max(Ji.sup != null ? Ji.sup : Ji.topo, Ji.topo != null ? Ji.topo : -Infinity) + Ki;
return function (Ni) { return !Ni || !(Ni.y < Li || Ni.y > Mi); };
}
function Pa(Ji, Ki, Li, Mi) {
var Ni = null, Oi = {}, Pi = Math.min.apply(null, Li), Qi = Math.max.apply(null, Li), Ri = Math.min.apply(null, Mi), Si = Math.max.apply(null, Mi);
try { Ni = tb(Ji, Ki); } catch (Ti) { Ni = null; } if (!Ni) return [];
Ni.edif.forEach(function (Ti) { Oi[Ti.id] = Ti; });
return Ni.vaos.filter(function (Ti) { return Oi[Ti.parede] && Ti.tipo !== "janela" && !/correr/i.test(E(Ti.famId)) && Ti.x >= Pi && Ti.x <= Qi && Ti.z >= Ri && Ti.z <= Si; }).map(function (Ti) {
var Ui = F(Ti.rotY, Oi[Ti.parede].rotY), Vi = (Ti.maoDireita ? 1 : -1) * Ti.largura / 2, Wi = (Ti.abreFora ? 1 : -1) * Ti.largura; return [Ti.x + Math.cos(Ui) * Vi + Math.sin(Ui) * Wi, Ti.z - Math.sin(Ui) * Vi + Math.cos(Ui) * Wi];
});
}
function Qa(Ji, Ki, Li, Mi) {
var Ni = d("HidGeo", "./biminstgeo.js"), Oi = d("BimInst", "./biminst.js"), Pi = d("BimInstColocar", "./biminstcolocar.js"), Qi = {}, Ri = [];
if (!Ni || !Ni.registro) return Ri;
Ki.forEach(function (Si) { Qi[Si.id] = 1; });
D(Ji.acessorios).forEach(function (Si) {
if (!(Qi[Si.trecho] || Qi[Si.novoId]) || !Si.centro || !Si.dir || (Mi && !Mi(Si.centro, Si))) return;
var Ti = Infinity, Ui = -Infinity, Vi = Infinity, Wi = -Infinity;
try {
var Xi = (Oi && Oi.ACESSORIOS && Oi.ACESSORIOS[Si.acessorio] && Oi.ACESSORIOS[Si.acessorio].variantes[Si.variante]) || {};
var Yi = Ni.registro({ centro: Si.centro, dir: Si.dir, comprimento: Si.comprimento, dn: Si.dn, material: Si.material, variante: Si.variante, acessorio: Si.acessorio, varMaterial: Xi.material, base: Si.base },
{ lod: "longe", frente: Pi && Pi.frenteAcessorio ? Pi.frenteAcessorio(Si) : null });
D(Yi && Yi.partes).forEach(function (Zi) {
var _i = (Zi.malha && Zi.malha.pos) || [];
for (var $i = 0; $i + 2 < _i.length; $i += 3) { Ti = Math.min(Ti, _i[$i]); Ui = Math.max(Ui, _i[$i]); Vi = Math.min(Vi, _i[$i + 2]); Wi = Math.max(Wi, _i[$i + 2]); }
});
} catch (Zi) { return; }
if (isFinite(Ti)) Ri.push([Ti * Li, Vi * Li, Ui * Li, Wi * Li]);
});
return Ri;
}
function Ra(Ji, Ki, Li, Mi, Ni, Oi, Pi) {
var Qi = Fa(Ji, Li, Mi, Ki), Ri = xa(Ji, Li, Mi), Si = 1000 / Ni, Ti = true, Ui = Ni > b.marcaElev.escMax ? [] : dc(Pi, Si);
var Vi = Ti ? Fb(Qi, Li) : null, Wi = Na(Ji, Mi), Xi = Oa(Mi);
var Yi = function (ej, fj) { return Xi(ej) && !(fj ? Wi.acess(fj) : Wi.ponto(ej)); };
var Zi = Ki !== "agua_fria" || !Wi.caixas.length ? [] : Dc(Ji.modelo).filter(function (ej) { return ej.diametro && Wi.caixas.indexOf(ej.id) >= 0; });
var _i = ga(Ji.rede, Ji.ix, Ki, Li, Ji.pavs, Si, { medio: Ti, nome: Ji.nomeAp, colunas: Ji.colunas, obstaculos: Db(Vi, Si).concat(Ui.map(function (ej) { return ej.box; }), Qa(Ji.rede, Li, Si, Yi)), segExtra: Eb(Vi, Si, 0, 0), deTubo: Ya, noPapel: Yi,
extras: Zi.map(function (ej) { var fj = ej.diametro / 2, gj = fj * Math.SQRT1_2; return { id: "proj:" + ej.id, s: b.reserv.rotProj + ej.nome, anchors: [[-gj, -gj], [-gj, gj], [gj, -gj], [gj, gj], [-fj, 0], [fj, 0]].map(function (hj) { return [(ej.x + hj[0]) * Si, (ej.z + hj[1]) * Si]; }) }; }), etiquetas: Ia(Ji, Li, Mi, Ni), cotasFundo: Aa(Ri.recorte, Ja(Ji, Ki, Mi, Ni)), cotasTrechos: !Ri.recorte && !(Ji.cfg && Ji.cfg.cotaTrechos === false), cotaFora: Ka(Ji, Mi), semSub: function (ej) { return D(Ji.salasAgua && Ji.salasAgua[Mi.cota]).some(function (fj) { return ej.x >= fj.x0 && ej.x <= fj.x1 && ej.z >= fj.z0 && ej.z <= fj.z1; }); } });
D(_i.avisos).forEach(function (ej) { Ji.avisos.push(ej); });
var $i = ka(_i), aj = Ri.xs, bj = Ri.zs;
$i = { x0: Math.min($i.x0, Math.min.apply(null, aj) * Si), y0: Math.min($i.y0, Math.min.apply(null, bj) * Si), x1: Math.max($i.x1, Math.max.apply(null, aj) * Si), y1: Math.max($i.y1, Math.max.apply(null, bj) * Si) };
if (!Ri.recorte && !(Ji.cfg && Ji.cfg.arquitetura === false)) Pa(Ji, Mi, aj, bj).forEach(function (ej) { $i.x0 = Math.min($i.x0, ej[0] * Si); $i.y0 = Math.min($i.y0, ej[1] * Si); $i.x1 = Math.max($i.x1, ej[0] * Si); $i.y1 = Math.max($i.y1, ej[1] * Si); });
Ui.forEach(function (ej) { $i.x0 = Math.min($i.x0, ej.box[0]); $i.y0 = Math.min($i.y0, ej.box[1]); $i.x1 = Math.max($i.x1, ej.box[2]); $i.y1 = Math.max($i.y1, ej.box[3]); });
var cj = Oi, dj = "ESC 1:" + Ni + (Ri.recorte ? " - AMPLIAÇÃO (ver planta-chave)" : (Ti ? " - nível de detalhe ALTO" : ""));
return { tipo: "planta", titulo: cj, escala: Ni, bbY0: $i.y0, w: Math.max($i.x1 - $i.x0, R(cj, Ji.geo)) + b.folgaVista * 2, h: $i.y1 - $i.y0 + b.titulo + b.folgaVista,
desenhar: function (ej, fj, gj, hj) {
var ij = fj + b.folgaVista - $i.x0, jj = gj + b.folgaVista - $i.y0;
ej._tituloMaxW = Math.max($i.x1 - $i.x0, R(cj, Ji.geo)) + b.folgaVista; W(ej, fj + b.folgaVista, gj + ($i.y1 - $i.y0) + b.folgaVista * 1.5, cj, dj); ej._tituloMaxW = null;
hc(ej, Ji, Mi, Si, ij, jj);
ec(ej, Ui, ij, jj);
var kj = bf(Ji, Ki, Li, Mi, $i, Si, { ocultar: Wi.uids });
if (kj) ej.add('<image data-im="' + kj.key + '" x="' + G(ij + $i.x0) + '" y="' + G(jj + $i.y0) + '" width="' + G($i.x1 - $i.x0) + '" height="' + G($i.y1 - $i.y0) + '" preserveAspectRatio="none" href="' + kj.href + '"/>');
var lj = {}; for (var mj in Ri.ctx) if (Object.prototype.hasOwnProperty.call(Ri.ctx, mj)) lj[mj] = Ri.ctx[mj];
if (kj) lj.soContorno = true;
if (Ri.recorte) { var nj = Ri.recorte; lj.recorte = nj; lj.loucas = D(Ri.ctx.loucas).filter(function (qj) { var rj = (qj[0][0] + qj[1][0]) / 2, sj = (qj[0][2] + qj[1][2]) / 2; return rj >= nj.x0 && rj <= nj.x1 && sj >= nj.z0 && sj <= nj.z1; }); }
else { var oj = za(Ri); if (oj) lj.recorte = oj; }
var pj = D(_i.textos).concat(D(_i.simbolos)).map(function (qj) { return qj.box; }).concat(Ui.map(function (qj) { return qj.box; })).filter(Boolean).map(function (qj) { return [qj[0] + ij, qj[1] + jj, qj[2] + ij, qj[3] + jj]; });
yb(ej, lj, Si, ij, jj, (Ti ? Eb(Vi, Si, ij, jj) : []).concat(D(_i.linhas).filter(function (qj) { return qj.tipo === "chamada"; }).map(function (qj) { return [qj.x1 + ij, qj.y1 + jj, qj.x2 + ij, qj.y2 + jj]; })),
{ obst: pj, area: [ij + $i.x0 - b.folgaVista / 2, jj + $i.y0 - b.folgaVista / 2, ij + $i.x1 + b.folgaVista / 2, jj + $i.y1] });
Zi.forEach(function (qj) { ej.add('<circle cx="' + G(qj.x * Si + ij) + '" cy="' + G(qj.z * Si + jj) + '" r="' + G(qj.diametro / 2 * Si) + '" fill="none" stroke="' + b.reserv.corProj + '" stroke-width="0.18" stroke-dasharray="2 1.2" data-cam="HID-CONTEXTO"/>'); });
if (Ki === "gas") Sa(ej, Ji, Mi, Si, ij, jj, hj);
$(ej, Li);
if (Ti) { if (!kj) Cb(ej, Qi, Li, Si, ij, jj, Vi); Eb(Vi, Si, ij, jj).forEach(function (qj) { hj.tubos.push(qj); }); }
aa(ej, _i, ij, jj, hj);
Ji.prims.push(_i);
} };
}
function Sa(Ji, Ki, Li, Mi, Ni, Oi, Pi) {
var Qi = Ki.modelo && Ki.modelo.estado, Ri = null;
D(Qi && Qi.familias).forEach(function (Ui) { if (/^ra-gas-abrigo/.test(E(Ui.famId))) Ri = Ui; });
var Si = D(Ki.rede && Ki.rede.trechos).filter(function (Ui) { return Ui.sistema === "gas"; });
if (!Si.length) { Ji.texto(Ni + 5, Oi + 5, "REDE DE GÁS NÃO TRAÇADA NO MODELO - PENDÊNCIA", 3, { cor: b.vermelho }); return; }
if (Ri) {
try {
wa(Qi, Ki.modelo.avaliarFam, [0, 1, 0], function (Ui) { return Ui.id === Ri.id; }).forEach(function (Ui) { Ji.linha(Ui[0][0] * Mi + Ni, Ui[0][2] * Mi + Oi, Ui[1][0] * Mi + Ni, Ui[1][2] * Mi + Oi, "HID-GAS-TUBO"); });
} catch (Ui) { Ki.avisos.push("Abrigo de gás: contorno não desenhado (" + (Ui && Ui.message) + ")."); }
Ji.texto(Ri.x * Mi + Ni + 9, Ri.z * Mi + Oi - 4, "ABRIGO GLP (2 x P13)", 2.3, { peso: 0.2 });
}
var Ti = null; Si.forEach(function (Ui) { [Ui.p1, Ui.p2].forEach(function (Vi) { if (!Ti || Vi.y > Ti.y) Ti = Vi; }); });
if (Ti) Ji.texto(Ti.x * Mi + Ni + 4, Ti.z * Mi + Oi + 5, "PONTO DO COOKTOP +" + J(Ti.y - Li.cota, 2) + " - cobre ø15 embutido", 2.1, {});
}
var Ta = null;
function Ua(Ji) { var Ki = /^1\s*:\s*(\d+)$/.exec(E(Ji)); if (!Ki && typeof Ji === "number" && isFinite(Ji) && Ji > 0) return "1:" + Ji; return Ki ? "1:" + Ki[1] : "sem"; }
function Va(Ji, Ki, Li, Mi, Ni) {
Ji._nBloco = (Ji._nBloco || 0) + 1;
var Oi = v(), Pi = E(Ni) || (Oi ? Oi.chaveBloco(Ki, Ge ? ui(Ge.titulo) : "", Ji._nBloco) : "");
return '<g data-bloco="' + E(Ki).toLowerCase() + "-" + I(Ji._nBloco) + '" data-x="' + G(Mi.x) + '" data-y="' + G(Mi.y) + '" data-w="' + G(Mi.w) + '" data-h="' + G(Mi.h) + '" data-escala="' + Ua(Li) + '"' + (Pi ? ' data-chave="' + H(Pi) + '"' : "") + ">";
}
function Wa(Ji, Ki, Li, Mi, Ni, Oi) {
var Pi = Ji.s.length, Qi; Ji.s.push("");
try { Qi = Ni(); } finally { Ji.s.push("</g>"); Ji.s[Pi] = Va(Ji, Ki, typeof Li === "function" ? Li(Qi) : Li, Mi, Oi); }
return Qi;
}
function Xa() { if (!Ta) Ta = new (f().Desenho)(Z(), null); return Ta; }
function Ya(Ji) { var Ki = x(), Li = null; try { Li = Ki ? Ki.cotasTubo(Ji.material, Ji.dn) : null; } catch (Mi) { Li = null; } return Li && Li.de > 0 ? Li.de : +Ji.dn || 0; }
function Za(Ji, Ki, Li, Mi, Ni, Oi, Pi, Qi) {
Qi = Qi || {}; var Ri = b.elev, Si = Ji.sg.length, Ti = function (_i, $i) { return J((_i - $i) / Mi, 2); };
var Ui = Ki.cotaXs.filter(function (_i, $i, aj) { return $i === 0 || _i - aj[$i - 1] >= Ri.minTrecho || $i === aj.length - 1; });
if (Ui.length > 2) {
var Vi = Ui.map(function (_i) { return [_i + Ni, Ki.yFundo + Oi + (Qi.folgaH != null ? Qi.folgaH : Ri.folgaH)]; }), Wi = [];
for (var Xi = 0; Xi + 1 < Ui.length; Xi++) Wi.push(Ti(Ui[Xi + 1], Ui[Xi]));
Ji.cadeia(Vi, 0, Wi, { foraSeUnico: true, offs: [-3, -6] });
}
if (!Qi.semCotaV) [[Ki.cotaYsE, -Li.cotaV], [Ki.cotaYsD, Ki.w + Li.cotaV]].forEach(function (_i) {
var $i = D(_i[0]).slice().sort(function (ej, fj) { return fj - ej; });
$i = $i.filter(function (ej) { return Math.abs(ej - Ki.yPiso) >= Ri.minTrecho; }).concat([Ki.yPiso]).sort(function (ej, fj) { return fj - ej; });
var aj = []; $i.forEach(function (ej) { if (!aj.length || Math.abs(ej - aj[aj.length - 1]) >= Ri.minTrecho) aj.push(ej); else if (ej === Ki.yPiso) aj[aj.length - 1] = ej; });
if (aj.length < 2) return;
var bj = aj.map(function (ej) { return [_i[1] + Ni, ej + Oi]; }), cj = [];
for (var dj = 0; dj + 1 < aj.length; dj++) cj.push(Ti(aj[dj], aj[dj + 1]));
Ji.cadeia(bj, 0, cj, { foraSeUnico: true, desde: bj.map(function () { return false; }), offs: _i[1] < 0 ? [3, 6] : [-3, -6] });
});
var Yi = -Infinity; for (var Zi = Si; Zi < Ji.sg.length; Zi++) { Pi.cotas.push(Ji.sg[Zi]); Yi = Math.max(Yi, Ji.sg[Zi][1], Ji.sg[Zi][3]); }
return { yMax: Yi };
}
function _a(Ji, Ki, Li, Mi) {
var Ni = Mi || null, Oi, Pi = Ki.pv;
for (Oi = 0; Oi < b.escalasCorte.length && !Ni; Oi++) {
var Qi = 1000 / b.escalasCorte[Oi], Ri = Ki.w.L * Qi + b.folgaCorte * 2 + 2 * (b.elev.cotaV + b.elev.margemV), Si = (Math.min(Ki.w.y1, Pi.topo) - Pi.cota + b.cortePiso) * Qi + b.folgaCorte * 3 + b.titulo;
if (Ri <= Li.w * b.corteFracW && Si <= Li.h * b.corteFracH) Ni = b.escalasCorte[Oi];
}
Ki.escala = Ni || b.escalasCorte[b.escalasCorte.length - 1];
Ki.cotaV = b.elev.cotaV;
var Ti = Ac(Ji, Ki, 1000 / Ki.escala), Ui = ka(Ti), Vi = g().K, Wi = b.elev.margemV + b.elev.cotaV;
var Xi = b.elev.titulo + " - " + nc(Ki.nome, Ki.letra), Yi = Math.max(Ui.x1 - Ui.x0 + 2 * Wi, R(Xi, Ji.geo) * b.elev.tituloK);
var Zi = function (_i) { var $i = {}; for (var aj in Ki) if (Object.prototype.hasOwnProperty.call(Ki, aj)) $i[aj] = Ki[aj]; return [_a(Ji, $i, Li, _i)]; };
return { tipo: "corte", ph: Ki, ref: { g: "corte", e: Ki.escala, i: 0, monta: Zi }, titulo: Xi, escala: Ki.escala, w: Yi + b.folgaVista * 2, h: Math.max(Ui.y1, Ti.yFundo) - Ui.y0 + b.folgaCorte / 2 + b.elev.folgaTit * 2 + b.elev.alturaTit + b.folgaVista * 2,
desenhar: function (_i, $i, aj, bj) {
var cj = $i + b.folgaVista - Ui.x0 + Wi, dj = aj + b.folgaVista - Ui.y0;
aa(_i, Ti, cj, dj, bj);
var ej = Za(_i, Ti, Ki, 1000 / Ki.escala, cj, dj, bj, { folgaH: b.folgaCorte / 2 });
var fj = dj + Ti.yFundo + b.folgaCorte / 2 + b.elev.folgaTit * 2; if (ej && isFinite(ej.yMax)) fj = Math.max(fj, ej.yMax + b.elev.folgaTit / 2);
_i._tituloK = b.elev.tituloK; _i._tituloMaxW = Yi; W(_i, $i + b.folgaVista, fj, Xi, "ESC 1:" + Ki.escala); _i._tituloMaxW = null; _i._tituloK = null; cc(_i, Ki);
D(Ti.avisos).forEach(function (gj) { Ji.avisos.push(gj); });
Ji.prims.push(Ti);
} };
}
function $a(Ji, Ki) {
var Li = Ji.geo.area, Mi = F(Ji.cfg && Ji.cfg.escala, null), Ni = b.folgaVista * 2 + b.folgaRotulos;
function Oi(Ri) { var Si = 1000 / Ri; return Ki.every(function (Ti) { return Ti.W * Si + Ni <= Li.w && Ti.H * Si + Ni + b.titulo <= Li.h; }); }
if (Mi && Oi(Mi)) return Mi;
var Pi = Mi || Ki.some(function (Ri) { return Ri && Ri.recorte; }) ? 0 : b.escalaPlantaMin;
for (var Qi = 0; Qi < b.escalas.length; Qi++) if (b.escalas[Qi] >= Pi && Oi(b.escalas[Qi])) {
if (Mi) Ji.avisos.push("Não coube na 1:" + Mi + " escolhida; saiu na 1:" + b.escalas[Qi] + " (a maior que cabe sem cortar).");
return b.escalas[Qi];
}
Ji.avisos.push("A rede não cabe nem na menor escala (1:" + b.escalas[b.escalas.length - 1] + ") — dividir por ambiente ou usar folha maior.");
return b.escalas[b.escalas.length - 1];
}
function ab(Ji, Ki, Li) {
var Mi = [];
var Ni = b.entreVistas;
function Oi(Qi, Ri, Si, Ti) {
if (Ri < 0 || Si < 0 || Ri + Ti.w > Ki.w || Si + Ti.h > Ki.h) return false;
return Qi.itens.every(function (Ui) { return Ri + Ti.w + Ni <= Ui.px || Ui.px + Ui.w + Ni <= Ri || Si + Ti.h + Ni <= Ui.py || Ui.py + Ui.h + Ni <= Si; });
}
function Pi(Qi, Ri) {
if (Qi.x + Ri.w <= Ki.w && Qi.y + Ri.h <= Ki.h && (!Qi.livre || Oi(Qi, Qi.x, Qi.y, Ri))) return { x: Qi.x, y: Qi.y, nova: false };
var Si = Qi.y + Qi.hl + Ni;
if (Ri.w <= Ki.w && Si + Ri.h <= Ki.h && (!Qi.livre || Oi(Qi, 0, Si, Ri))) return { x: 0, y: Si, nova: true };
var Ti = [];
Qi.itens.forEach(function (Vi) { Ti.push([Vi.px + Vi.w + Ni, Vi.py], [Vi.px, Vi.py + Vi.h + Ni], [0, Vi.py + Vi.h + Ni]); });
Ti.sort(function (Vi, Wi) { return Vi[1] - Wi[1] || Vi[0] - Wi[0]; });
for (var Ui = 0; Ui < Ti.length; Ui++) if (Oi(Qi, Ti[Ui][0], Ti[Ui][1], Ri)) return { x: Ti[Ui][0], y: Ti[Ui][1], nova: false, livre: true };
return null;
}
Ji.forEach(function (Qi) {
var Ri = null, Si = null;
if (Li !== false) for (var Ti = 0; Ti < Mi.length && !Si; Ti++) { Si = Pi(Mi[Ti], Qi); if (Si) Ri = Mi[Ti]; }
if (!Si) { Ri = { itens: [], x: 0, y: 0, hl: 0 }; Mi.push(Ri); Si = { x: 0, y: 0, nova: false }; }
if (Si.livre) { Ri.livre = true; Qi.px = Si.x; Qi.py = Si.y; Qi.linha = "livre"; Ri.itens.push(Qi); return; }
if (Si.nova) { Ri.y = Si.y; Ri.x = 0; Ri.hl = 0; }
Qi.px = Si.x; Qi.py = Si.y; Qi.linha = Si.y; Ri.itens.push(Qi);
Ri.x = Si.x + Qi.w + b.entreVistas; Ri.hl = Math.max(Ri.hl, Qi.h);
});
Mi.forEach(function (Qi) {
var Ri = {}, Si = 0;
if (Qi.livre) {
var Ti = 0; Qi.itens.forEach(function (Xi) { Ti = Math.max(Ti, Xi.px + Xi.w); Si = Math.max(Si, Xi.py + Xi.h); });
var Ui = (Ki.w - Ti) / 2, Vi = (Ki.h - Si) / 2; Qi.itens.forEach(function (Xi) { Xi.px += Ui; Xi.py += Vi; });
Qi.ocupacao = Qi.itens.reduce(function (Xi, Yi) { return Xi + Yi.w * Yi.h; }, 0) / (Ki.w * Ki.h); return;
}
Qi.itens.forEach(function (Xi) { (Ri[Xi.linha] = Ri[Xi.linha] || []).push(Xi); Si = Math.max(Si, Xi.py + Xi.h); });
Object.keys(Ri).forEach(function (Xi) { var Yi = Ri[Xi], Zi = Yi[Yi.length - 1].px + Yi[Yi.length - 1].w, _i = (Ki.w - Zi) / 2; Yi.forEach(function ($i) { $i.px += _i; }); });
var Wi = (Ki.h - Si) / 2; Qi.itens.forEach(function (Xi) { Xi.py += Wi; });
Qi.ocupacao = Qi.itens.reduce(function (Xi, Yi) { return Xi + Yi.w * Yi.h; }, 0) / (Ki.w * Ki.h);
});
return Mi;
}
function bb(Ji) {
var Ki = Ji.D, Li = Ji.geo.area, Mi = {}, Ni = [];
D(Ji.vistas).forEach(function (Oi) { Mi["1:" + Oi.escala] = 1; if (Oi.naoLiberado) Ni.push(Oi.naoLiberado); Wa(Ki, Oi.tipo === "corte" || /^(reservatorio|corte-sanitario)/.test(Oi.tipo) ? Oi.tipo : Oi.tipo === "chave" ? "chave" : "planta", "1:" + Oi.escala, { x: Li.x + Oi.px, y: Li.y + Oi.py, w: Oi.w, h: Oi.h }, function () { Oi.desenhar(Ki, Li.x + Oi.px, Li.y + Oi.py, Ji.chk); }, Oi.tipo === "chave" ? "chave|" + Oi.titulo : undefined); });
return { escala: Object.keys(Mi).join(" / ") || "INDICADA", naoLiberado: Ni.join("  |  ") };
}
function cb(Ji) {
var Ki = Math.cos(Ji.rotY || 0), Li = Math.sin(Ji.rotY || 0), Mi = Ki, Ni = -Li, Oi = Li, Pi = Ki, Qi = Ji.comprimento / 2, Ri = Ji.espessura / 2;
return { c: [Ji.cx, Ji.cz], u: [Mi, Ni], n: [Oi, Pi], L: Ji.comprimento, esp: Ji.espessura, y0: Ji.cy - Ji.altura / 2, y1: Ji.cy + Ji.altura / 2, id: Ji.id,
pts: [[Ji.cx - Mi * Qi - Oi * Ri, Ji.cz - Ni * Qi - Pi * Ri], [Ji.cx + Mi * Qi - Oi * Ri, Ji.cz + Ni * Qi - Pi * Ri],
[Ji.cx + Mi * Qi + Oi * Ri, Ji.cz + Ni * Qi + Pi * Ri], [Ji.cx - Mi * Qi + Oi * Ri, Ji.cz - Ni * Qi + Pi * Ri]] };
}
function db(Ji, Ki) {
return D(Ji && Ji.caixas).filter(function (Li) { return Li && Li.tipo === "parede" && Li.comprimento > 0 && Li.espessura > 0 && Li.altura > 0; })
.map(cb).filter(function (Li) { return !Ki || (Li.y1 > Ki.cota + g().K.tolPiso_m && Li.y0 < Ki.topo - g().K.tolPiso_m); });
}
function eb(Ji, Ki, Li) {
var Mi = Ji.pv || Ji.pavs[0], Ni = Ji.cfg && Ji.cfg.fundoArq === false ? null : tb(Ji, Mi);
if (Ni && Ni.edif.length) {
var Oi = Ni.edif.concat(Ni.pilares), Pi = [], Qi = [];
Oi.forEach(function (cj) { D(cj.pts).forEach(function (dj) { Pi.push(dj[0]); Qi.push(dj[1]); }); });
var Ri = [];
var Si = va(Ji.redeTotal || Ji.rede);
try { Ri = wa(Ji.modelo.estado, Ji.modelo.avaliarFam, [0, 1, 0], function (cj) { return Si(cj) && !(Ji.folhaResv && Ma(cj, Mi)) && cj.y >= Mi.cota - g().K.tolPiso_m - b.cortePiso && cj.y < Mi.topo; }); } catch (cj) { Ri = []; }
return { paredes: [{ pts: [[Math.min.apply(null, Pi), Math.min.apply(null, Qi)], [Math.max.apply(null, Pi), Math.max.apply(null, Qi)]] }], loucas: Ri, arq: Ni, c: Ji };
}
var Ti = Ji.modelo && Ji.modelo.estado, Ui = Ji.pv || Ji.pavs[0], Vi = b.ambFolga;
var Wi = Math.min.apply(null, Ki) - Vi, Xi = Math.max.apply(null, Ki) + Vi, Yi = Math.min.apply(null, Li) - Vi, Zi = Math.max.apply(null, Li) + Vi;
try {
var _i = a.CadAmbientesUI, $i = _i && _i.paredesRef ? D(_i.paredesRef()) : [];
$i = $i.filter(function (cj) { return Math.abs(F(cj.base, 0) - F(Ui.cota, 0)) <= g().K.tolPiso_m + 0.05; });
$i.forEach(function (cj) { [cj.a, cj.b].forEach(function (dj) { Wi = Math.min(Wi, dj.x); Xi = Math.max(Xi, dj.x); Yi = Math.min(Yi, dj.z); Zi = Math.max(Zi, dj.z); }); });
} catch (cj) { }
D(Ji.ambientes).forEach(function (cj) { if (cj.x1 >= Wi && cj.x0 <= Xi && cj.z1 >= Yi && cj.z0 <= Zi) { Wi = Math.min(Wi, cj.x0); Xi = Math.max(Xi, cj.x1); Yi = Math.min(Yi, cj.z0); Zi = Math.max(Zi, cj.z1); } });
var aj = db(Ti, Ui).filter(function (cj) { return cj.pts.some(function (dj) { return dj[0] >= Wi && dj[0] <= Xi && dj[1] >= Yi && dj[1] <= Zi; }) || !!Ce(cj, { x0: Wi, x1: Xi, z0: Yi, z1: Zi }); });
var bj = [];
try {
bj = wa(Ti, Ji.modelo.avaliarFam, [0, 1, 0], function (cj) { return !(Ji.folhaResv && Ma(cj, Ui)) && cj.y >= Ui.cota - g().K.tolPiso_m - b.cortePiso && cj.y < Ui.topo && cj.x >= Wi && cj.x <= Xi && cj.z >= Yi && cj.z <= Zi; });
} catch (cj) { bj = []; }
return { paredes: aj, loucas: bj, extensao: { x0: Wi, x1: Xi, z0: Yi, z1: Zi } };
}
function fb(Ji, Ki, Li, Mi, Ni, Oi) {
Ji.traco(Ki, true);
Ji.add('<polygon points="' + Ki.map(function (Pi) { return G(Pi[0]) + "," + G(Pi[1]); }).join(" ") + '" fill="' + Li + '"' + (Mi ? ' stroke="' + Mi + '" stroke-width="' + G(Ni) + '" stroke-linejoin="round"' : ' stroke="none"') + (Oi ? ' data-cam="' + Oi + '"' : "") + "/>");
}
function gb(Ji) {
Ji._semNegrito = true;
var Ki = Ji.estilo;
Ji.estilo = function (Mi, Ni) { var Oi = Ki.call(this, Mi, Ni); return / data-cam="/.test(Oi) ? Oi : Oi + ' data-cam="' + H(Mi) + '"'; };
var Li = Ji.cadeia;
if (Li) Ji.cadeia = function () {
var Mi = Array.prototype.slice.call(arguments), Ni = {}; for (var Oi in (Mi[3] || {})) Ni[Oi] = Mi[3][Oi]; Ni.leituraNorma = true; Mi[3] = Ni;
var Pi = this.s.length, Qi = Li.apply(this, Mi), Ri = b.isoRef.corCota;
for (var Si = Pi; Si < this.s.length; Si++) this.s[Si] = String(this.s[Si]).replace(/ stroke="#0{3}(?:0{3})?"/g, ' stroke="' + Ri + '"').replace(/^<text (?![^>]* fill=)/, '<text fill="' + Ri + '" ');
return Qi;
};
ob(Ji);
return Ji;
}
var hb = [[1, 0], [1, -1], [0, -1], [-1, -1], [-1, 0], [-1, 1], [0, 1], [1, 1]];
function ib(Ji, Ki, Li, Mi, Ni) {
var Oi = L(Li, Mi), Pi = Ni.al || "E", Qi = Pi === "C" ? Ji - Oi / 2 : (Pi === "D" ? Ji - Oi : Ji), Ri = Ni.meio ? Ki + 0.37 * Mi : Ki;
return [Qi, Ri - 0.76 * Mi, Qi + Oi, Ri + 0.18 * Mi];
}
function jb(Ji, Ki, Li) {
var Mi = Ji[0], Ni = Ji[1], Oi = Ji[2] - Ji[0], Pi = Ji[3] - Ji[1], Qi = 0, Ri = 1, Si = [-Oi, Oi, -Pi, Pi], Ti = [Mi - (Ki[0] - Li), (Ki[2] + Li) - Mi, Ni - (Ki[1] - Li), (Ki[3] + Li) - Ni], Ui;
for (Ui = 0; Ui < 4; Ui++) { if (Si[Ui] === 0) { if (Ti[Ui] < 0) return false; } else { var Vi = Ti[Ui] / Si[Ui]; if (Si[Ui] < 0) { if (Vi > Ri) return false; if (Vi > Qi) Qi = Vi; } else { if (Vi < Qi) return false; if (Vi < Ri) Ri = Vi; } } }
return Qi <= Ri;
}
function kb(Ji, Ki, Li) {
var Mi;
for (Mi = 0; Mi < Ji.tb.length; Mi++) { var Ni = Ji.tb[Mi]; if (Ni[0] < Ki[2] + Li && Ni[2] > Ki[0] - Li && Ni[1] < Ki[3] + Li && Ni[3] > Ki[1] - Li) return false; }
for (Mi = 0; Mi < Ji.sg.length; Mi++) if (jb(Ji.sg[Mi], Ki, 0)) return false;
return true;
}
b.posAneis = 4; b.posAneisLonge = 14;
b.corteSan = { escalas: [20, 25, 50], porFolha: 2, wDir: [2, 2, 40], hInf: [0, 0, 13] };
b.folgaRegiao = 0.3;
b.posBalao = { dirs: 24, passo: 1.5, max: 46, folga: 0.5, pTraco: 1.2, pMexe: 0.15 };
b.geralIso = { corPlanta: "#9aa1a8", penaPlanta: 0.18, kJunto: 16, fatias: [0.38, 0.42, 0.46, 0.54, 0.58, 0.62], sub: "SEM ESCALA - alturas em m a partir do piso de cada pavimento" };
var lb = true;
function mb(Ji, Ki, Li) { var Mi = Li[2] - Li[0], Ni = Li[3] - Li[1], Oi = Mi * Mi + Ni * Ni, Pi = Oi ? ((Ji - Li[0]) * Mi + (Ki - Li[1]) * Ni) / Oi : 0; Pi = Math.max(0, Math.min(1, Pi)); return Math.hypot(Ji - Li[0] - Pi * Mi, Ki - Li[1] - Pi * Ni); }
function nb(Ji, Ki, Li, Mi) {
var Ni = b.posBalao, Oi = D(Ji._grp), Pi = [1e9, 1e9, 1e9, 1e9], Qi = 0;
Ji._grp = [];
function Ri(Ui, Vi, Wi) {
var Xi = Ui.r + Ni.folga, Yi, Zi, _i, $i;
if (Ui.lim && (Vi - Ui.r < Ui.lim.x0 || Vi + Ui.r > Ui.lim.x1 || Wi - Ui.r < Ui.lim.y0 || Wi + Ui.r > Ui.lim.y1)) return false;
if (Ji._area && (Vi - Xi < Ji._area.x || Vi + Xi > Ji._area.x + Ji._area.w || Wi - Xi < Ji._area.y || Wi + Xi > Ji._area.y + Ji._area.h)) return false;
for (Yi = 0; Yi < Ji.tb.length; Yi++) { Zi = Ji.tb[Yi]; _i = Math.max(Zi[0] - Vi, 0, Vi - Zi[2]); $i = Math.max(Zi[1] - Wi, 0, Wi - Zi[3]); if (_i * _i + $i * $i < Xi * Xi) return false; }
for (Yi = 0; Yi < Ki.length; Yi++) if (mb(Vi, Wi, Ki[Yi]) < Xi) return false;
for (Yi = 0; Yi < Li.length; Yi++) { Zi = Li[Yi]; _i = Math.max(Zi[0] - Vi, 0, Vi - Zi[2]); $i = Math.max(Zi[1] - Wi, 0, Wi - Zi[3]); if (_i * _i + $i * $i < Ui.r * Ui.r) return false; }
return !Oi.some(function (aj) { return aj !== Ui && Math.hypot(aj.x - Vi, aj.y - Wi) < aj.r + Xi; });
}
function Si(Ui, Vi, Wi) { var Xi = Ui.an[0] - Vi, Yi = Ui.an[1] - Wi, Zi = Math.hypot(Xi, Yi); return Zi > Ui.r + 0.1 ? [Ui.an[0], Ui.an[1], Vi + Xi / Zi * Ui.r, Wi + Yi / Zi * Ui.r] : null; }
function Ti(Ui) { return !!Ui && Ji.tb.some(function (Vi) { return !(Ui[0] >= Vi[0] && Ui[0] <= Vi[2] && Ui[1] >= Vi[1] && Ui[1] <= Vi[3]) && jb(Ui, Vi, -0.1); }); }
Oi.forEach(function (Ui) {
if (!Ui.an) return;
var Vi = Ji.tb.slice(Ui.tb, Ui.tb1), Wi, Xi, Yi, Zi, _i = null;
function $i() { Vi.forEach(function (mj, nj) { Ji.tb[Ui.tb + nj] = mj; }); }
for (Wi = Ui.tb; Wi < Ui.tb1; Wi++) Ji.tb[Wi] = Pi;
if (Ri(Ui, Ui.x, Ui.y)) { $i(); return; }
Zi = Ji.sg.filter(function (mj, nj) { return !(nj >= Ui.sg && nj < Ui.sg1) && mb(Ui.an[0], Ui.an[1], mj) < Ni.max + 2 * Ui.r; });
for (Xi = 0; Ui.r + Xi * Ni.passo + 0.6 <= Ni.max; Xi++) {
var aj = Ui.r + 0.6 + Xi * Ni.passo; if (_i && aj >= _i.custo) break;
for (Yi = 0; Yi < Ni.dirs; Yi++) {
var bj = Ui.an[0] + Math.cos(2 * Math.PI * Yi / Ni.dirs) * aj, cj = Ui.an[1] + Math.sin(2 * Math.PI * Yi / Ni.dirs) * aj;
if (!Ri(Ui, bj, cj) || Ti(Si(Ui, bj, cj))) continue;
var dj = 0; for (Wi = 0; Wi < Zi.length; Wi++) if (mb(bj, cj, Zi[Wi]) < Ui.r) dj++;
var ej = aj + Math.min(dj, 12) * Ni.pTraco + Math.hypot(bj - Ui.x, cj - Ui.y) * Ni.pMexe;
if (!_i || ej < _i.custo) _i = { custo: ej, x: bj, y: cj };
}
}
$i(); if (!_i) return;
var fj = Ji.s.length, gj = Ji.tb.length, hj = Ji.caixas ? Ji.caixas.length : 0, ij = Ji.sg.length, jj = Si(Ui, _i.x, _i.y), kj = "";
Ui.poe(_i.x, _i.y);
var lj = Ji.s.splice(fj, Ji.s.length - fj).join("");
Ji.tb.splice(gj, Ji.tb.length - gj).forEach(function (mj, nj) { Ji.tb[Ui.tb + nj] = mj; });
if (Ji.caixas) Ji.caixas.splice(hj, Ji.caixas.length - hj).forEach(function (mj, nj) { Ji.caixas[Ui.cx + nj] = mj; });
Ji.sg.splice(ij, Ji.sg.length - ij).forEach(function (mj, nj) { Ji.sg[Ui.sg + nj] = mj; });
if (jj) { Ji.linha(jj[0], jj[1], jj[2], jj[3], "HID-CHAMADA", ' data-trecho="' + H(Ui.trecho) + '"'); kj = Ji.s.pop(); }
Ui.ch.forEach(function (mj) { Ji.s[mj.s] = ""; Ji.sg[mj.sg] = Pi; });
Ji.s[Ui.s] = kj + lj; for (Wi = Ui.s + 1; Wi < Ui.s1; Wi++) Ji.s[Wi] = "";
if (jj && Mi) (Mi.chamadas = Mi.chamadas || []).push(jj);
Ui.x = _i.x; Ui.y = _i.y; Qi++;
});
Oi.forEach(function (Ui) { var Vi = Ui.r * 0.85; Li.push([Ui.x - Vi, Ui.y - Vi, Ui.x + Vi, Ui.y + Vi]); });
return Qi;
}
function ob(Ji) {
var Ki = Ji.texto; Ji._rot = [];
Ji.texto = function (Li, Mi, Ni, Oi, Pi) {
Pi = Pi || {};
var Qi = Ki.call(this, Li, Mi, Ni, Oi, Pi);
if (Pi.evitar && !Pi.rot && E(Ni) && this.tb.length) this._rot.push({ i: this.s.length - 1, t: this.tb.length - 1, c: (this.caixas && !Pi.semCaixa) ? this.caixas.length - 1 : -1, x: Li, y: Mi, ax: Pi.alvo ? Pi.alvo[0] : Li, ay: Pi.alvo ? Pi.alvo[1] : Mi, s: Ni, h: Oi, o: Pi });
return Qi;
};
Ji.resolverRotulos = function (Li) {
var Mi = 0, Ni = this, Oi = 0.25, Pi = D(Li && Li.tubos).concat(D(Li && Li.cotas), D(this._guias));
var Qi = D(Li && Li.pecas).slice();
function Ri(Vi) {
var Wi; for (Wi = 0; Wi < Ni.tb.length; Wi++) { var Xi = Ni.tb[Wi]; if (Xi[0] < Vi[2] + Oi && Xi[2] > Vi[0] - Oi && Xi[1] < Vi[3] + Oi && Xi[3] > Vi[1] - Oi) return false; }
if (Pi.some(function (Yi) { return jb(Yi, Vi, 0.15); })) return false;
return !Qi.some(function (Yi) { return Yi[0] < Vi[2] && Yi[2] > Vi[0] && Yi[1] < Vi[3] && Yi[3] > Vi[1]; });
}
function Si(Vi, Wi, Xi) {
var Yi = Math.max(Xi[0], Math.min(Vi, Xi[2])), Zi = Math.max(Xi[1], Math.min(Wi, Xi[3])), _i = [Vi, Wi, Yi, Zi], $i;
for ($i = 0; $i < Ni.tb.length; $i++) { var aj = Ni.tb[$i]; if (aj[0] > 1e8) continue; if (!(Vi >= aj[0] && Vi <= aj[2] && Wi >= aj[1] && Wi <= aj[3]) && jb(_i, aj, -0.1)) return false; }
return true;
}
var Ti = D(Li && Li.cotas);
function Ui(Vi, Wi, Xi) {
var Yi = [Vi, Wi, Math.max(Xi[0], Math.min(Vi, Xi[2])), Math.max(Xi[1], Math.min(Wi, Xi[3]))];
return Ti.concat(D(Ni._guias)).some(function (Zi) { var _i = (Yi[2] - Yi[0]) * (Zi[1] - Yi[1]) - (Yi[3] - Yi[1]) * (Zi[0] - Yi[0]), $i = (Yi[2] - Yi[0]) * (Zi[3] - Yi[1]) - (Yi[3] - Yi[1]) * (Zi[2] - Yi[0]), aj = (Zi[2] - Zi[0]) * (Yi[1] - Zi[1]) - (Zi[3] - Zi[1]) * (Yi[0] - Zi[0]), bj = (Zi[2] - Zi[0]) * (Yi[3] - Zi[1]) - (Zi[3] - Zi[1]) * (Yi[2] - Zi[0]); return _i * $i < 0 && aj * bj < 0; });
}
if (!lb) { this._rot = []; this._grp = []; return 0; }
Mi += nb(this, Pi, Qi, Li);
this._rot.forEach(function (Vi) {
var Wi = Ni.tb[Vi.t], Xi = Wi.slice();
Ni.tb[Vi.t] = [1e9, 1e9, 1e9, 1e9];
var Yi = Ri(Wi), Zi = null, _i = null, $i, aj;
if (!Yi) for ($i = 1; $i <= b.posAneis && !Zi; $i++) for (aj = 0; aj < hb.length && !Zi; aj++) {
var bj = hb[aj][0] * Vi.h * 1.3 * $i, cj = hb[aj][1] * Vi.h * 1.3 * $i, dj = [Wi[0] + bj, Wi[1] + cj, Wi[2] + bj, Wi[3] + cj];
if (Ri(dj) && Si(Vi.ax, Vi.ay, dj)) { if (!Ui(Vi.ax, Vi.ay, dj)) Zi = { x: Vi.x + bj, y: Vi.y + cj, b: dj }; else _i = _i || { x: Vi.x + bj, y: Vi.y + cj, b: dj }; }
}
if (!Yi && !Zi) for ($i = b.posAneis + 1; $i <= b.posAneisLonge && !Zi; $i++) for (aj = 0; aj < b.posBalao.dirs && !Zi; aj++) {
var ej = 2 * Math.PI * aj / b.posBalao.dirs, fj = Math.cos(ej) * (Vi.h * 1.3 * $i + (Wi[2] - Wi[0]) / 2 * Math.abs(Math.cos(ej))), gj = Math.sin(ej) * Vi.h * 1.3 * $i, hj = [Wi[0] + fj, Wi[1] + gj, Wi[2] + fj, Wi[3] + gj];
if (Ni._area && (hj[0] < Ni._area.x || hj[2] > Ni._area.x + Ni._area.w || hj[1] < Ni._area.y || hj[3] > Ni._area.y + Ni._area.h)) continue;
if (Ri(hj) && Si(Vi.ax, Vi.ay, hj)) { if (!Ui(Vi.ax, Vi.ay, hj)) Zi = { x: Vi.x + fj, y: Vi.y + gj, b: hj }; else _i = _i || { x: Vi.x + fj, y: Vi.y + gj, b: hj }; }
}
Zi = Zi || _i;
if (!Zi) { Ni.tb[Vi.t] = Xi; return; }
Ki.call(Ni, Zi.x, Zi.y, Vi.s, Vi.h, Vi.o);
var ij = Ni.s.pop(), jj = Ni.tb.pop(), kj = Vi.c >= 0 && Ni.caixas ? Ni.caixas.pop() : null;
Ni.s[Vi.i] = ij; Ni.tb[Vi.t] = jj; if (kj && Vi.c >= 0) Ni.caixas[Vi.c] = kj;
var lj = Math.max(Zi.b[0], Math.min(Vi.ax, Zi.b[2])), mj = Math.max(Zi.b[1], Math.min(Vi.ay, Zi.b[3]));
D(Vi.o.lider).forEach(function (nj) { Ni.s[nj.s] = ""; Ni.sg[nj.sg] = [1e9, 1e9, 1e9, 1e9]; });
Ni.linha(Vi.ax, Vi.ay, lj, mj, "HID-COTA");
if (Li) (Li.chamadas = Li.chamadas || []).push([Vi.ax, Vi.ay, lj, mj]);
Mi++;
});
this._rot = []; this._movidos = (this._movidos || 0) + Mi;
return Mi;
};
return Ji;
}
function pb() { return d("ArqModelo", "./arqmodelo.js"); }
function qb() { return d("ArqDesenho", "./arqdesenho.js"); }
b.fundo = { parede: "#6e6e6e", paredeMm: 0.25, preench: "#e0e0e0", movel: "#a6a6a6", vao: "#8c8c8c", texto: "#7a7a7a", leve: "#b4b4b4" };
function rb(Ji) {
var Ki = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(Ji); if (!Ki) return Ji;
var Li = Ki[1].length === 3 ? Ki[1].replace(/(.)/g, "$1$1") : Ki[1], Mi = parseInt(Li.slice(0, 2), 16), Ni = parseInt(Li.slice(2, 4), 16), Oi = parseInt(Li.slice(4, 6), 16);
var Pi = (0.3 * Mi + 0.59 * Ni + 0.11 * Oi) / 255, Qi = Math.round(110 + Pi * 100);
if (Pi > 0.97) return "#ffffff"; Qi = Math.min(235, Qi); var Ri = ("0" + Qi.toString(16)).slice(-2); return "#" + Ri + Ri + Ri;
}
function sb(Ji) {
var Ki = Ji.modelo; if (!Ki || !pb()) return null;
var Li = JSON.stringify((Ji.pavs || []).map(function (Mi) { return [Mi.nome, Mi.cota]; }));
if (Ki._hidArqChave !== Li) {
Ki._hidArqChave = Li; Ki._hidArq = null;
try { Ki._hidArq = pb().extrair({ estado: Ki.estado, avaliarFam: Ki.avaliarFam }, { pavimentos: (Ji.pavs || []).map(function (Mi) { return { nome: Mi.nome, cota: Mi.cota }; }) }); } catch (Mi) { Ki._hidArq = null; }
}
return Ki._hidArq;
}
function tb(Ji, Ki) {
var Li = sb(Ji); if (!Li) return null;
var Mi = 0; D(Li.pavimentos).forEach(function (Qi, Ri) { if (Qi.nome === Ki.nome) Mi = Ri; });
function Ni(Qi) { return Qi && Qi.status !== "demolido" && Qi.pav === Mi; }
var Oi = D(Li.paredes).filter(Ni), Pi = Oi.filter(function (Qi) { return !Qi.muro; });
return { dados: Li, paredes: Oi, edif: Pi, pilares: D(Li.pilares).filter(Ni), vaos: D(Li.vaos).filter(Ni), moveis: D(Li.moveis).filter(function (Qi) { return Ni(Qi) && !Lb.test(E(Qi.famId)) && !/^hid-(caixa-dagua|reservatorio)/.test(E(Qi.famId)); }), ambientes: D(Li.ambientes).filter(Ni) };
}
var ub = null;
function vb() {
if (ub) return ub;
var Ji = qb().estilo(), Ki = b.fundo;
Object.keys(Ji.camadas).forEach(function (Li) { var Mi = Ji.camadas[Li]; if (/^ARQ-/.test(Li)) Ji.camadas[Li] = { mm: Mi.mm, dash: Mi.dash, cor: rb(Mi.cor) }; });
Ji.camadas["ARQ-CONTEXTO"] = { mm: Ki.paredeMm, dash: null, cor: Ki.parede };
Ji.camadas["ARQ-MOVEL"] = { mm: 0.05, dash: null, cor: Ki.movel }; Ji.camadas["ARQ-LOUCA"] = { mm: 0.07, dash: null, cor: Ki.movel };
Ji.camadas["ARQ-VAO"] = { mm: 0.09, dash: null, cor: Ki.vao }; Ji.camadas["ARQ-BATENTE"] = { mm: 0.13, dash: null, cor: Ki.vao }; Ji.camadas["ARQ-ARCO"] = { mm: 0.05, dash: null, cor: Ki.leve };
ub = Ji; return Ji;
}
function wb(Ji, Ki, Li, Mi, Ni, Oi, Pi, Qi, Ri, Si) {
var Ti = qb(), Ui = Ba().poligonos(Li.paredes, Li.pilares, Li.vaos, Mi, cf), Vi = function (_i) { return [_i[0] * Ni + Oi, _i[1] * Ni + Pi]; }, Wi = [];
Ca(Ui.polys, Mi).forEach(function (_i) { var $i = Vi(_i[0]), aj = Vi(_i[1]); Ji.linha($i[0], $i[1], aj[0], aj[1], "HID-PAREDE"); Wi.push([$i[0], $i[1], aj[0], aj[1]]); });
if (!Ti) return;
var Xi = function (_i) { return !Mi ? D(_i) : D(_i).filter(function ($i) { var aj = F($i.x, F($i.cx, NaN)), bj = F($i.z, F($i.cz, NaN)); return aj >= Mi.x0 && aj <= Mi.x1 && bj >= Mi.z0 && bj <= Mi.z1; }); };
var Yi = { paredes: Li.paredes, pilares: Li.pilares, vaos: Xi(Li.vaos), moveis: [], ambientes: Si ? [] : Xi(Li.ambientes) };
var Zi = xb(Ki, Yi, Ni, Oi, Pi, Qi, null, Ri, Wi);
if (Mi) { Da(Ji, [Vi([Mi.x0, Mi.z0]), Vi([Mi.x1, Mi.z0]), Vi([Mi.x1, Mi.z1]), Vi([Mi.x0, Mi.z1])], true); Ji.add(Zi.base); Ji.add("</g>"); Ji.add(Zi.nomes); } else Ji.add(Zi.svg);
if (Ji.caixas) Zi.textos.forEach(function (_i) { Ji.caixas.push(_i); });
if (Ji.tb) Zi.caixas.forEach(function (_i) { Ji.tb.push(_i); });
Ji._guias = D(Ji._guias).concat(Zi.guias);
}
function xb(Ji, Ki, Li, Mi, Ni, Oi, Pi, Qi, Ri) {
var Si = qb(), Ti = vb(), Ui = Si.novo(Ti, true), Vi = Pi || Si.mapa([0, 0, 1, 1], Mi, Ni, Li), Wi = {};
Ki.paredes.forEach(function (dj) { Wi[dj.id] = dj; });
if (Ri) { Ui._vaosCortados = D(Ki.vaos).slice(); Ri.forEach(function (dj) { Ui.sg.push(dj); Ui.sgc[Ui.sg.length - 1] = "ARQ-PAREDE"; }); }
else {
Si.paredesPlanta(Ui, Vi, Ki.paredes, "fantasma");
Si.pilaresPlanta(Ui, Vi, Ki.pilares, "fantasma");
Si.moveisPlanta(Ui, Vi, Ki.moveis);
}
Si.vaosPlanta(Ui, Vi, Ki.vaos, Wi, "layout");
D(Oi).forEach(function (dj) { Ui.sg.push(dj); Ui.sgc[Ui.sg.length - 1] = "ARQ-SIMBOLO"; });
var Xi = Ui.s.length, Yi = Ui.tb.length, Zi = D(Qi && Qi.obst);
Zi.forEach(function (dj) { Ui.tb.push(dj); });
Si.rotulosAmbientes(Ui, Vi, Ki.ambientes, { completo: false, guia: Qi ? { area: Qi.area, tubo: "ARQ-SIMBOLO", paredes: Ki.paredes } : null });
Ui.tb.splice(Yi, Zi.length);
var _i = b.fundo, $i = Ui.s.splice(Xi);
function aj(dj) { return dj.replace(/(stroke|fill)="(#[0-9a-fA-F]{3,6})"/g, function (ej, fj, gj) {
if (fj === "fill" && /^#?(ececec|fff|ffffff)$/i.test(gj.replace("#", ""))) return fj + '="' + (/^#?(ececec)$/i.test(gj.replace("#", "")) ? _i.preench : "#ffffff") + '"';
if (fj === "fill" && /^#(1f1f1f|000|000000)$/i.test(gj)) return fj + '="' + _i.preench + '"';
return fj + '="' + rb(gj) + '"';
}).replace(/data-cam="ARQ-/g, 'data-cam="HID-ARQ-'); }
var bj = aj(Ui.svg()); Ui.s = $i; var cj = aj(Ui.svg());
return { svg: '<g data-fundo-arq="1">' + bj + cj + "</g>", base: '<g data-fundo-arq="1">' + bj + "</g>", nomes: cj ? '<g data-fundo-arq="1">' + cj + "</g>" : "", caixas: D(Ui.tb), textos: D(Ui.caixas), guias: D(Ui._guias) };
}
function yb(Ji, Ki, Li, Mi, Ni, Oi, Pi) {
var Qi = Ki.recorte, Ri = Qi ? [[Qi.x0 * Li + Mi, Qi.z0 * Li + Ni], [Qi.x1 * Li + Mi, Qi.z0 * Li + Ni], [Qi.x1 * Li + Mi, Qi.z1 * Li + Ni], [Qi.x0 * Li + Mi, Qi.z1 * Li + Ni]] : null;
if (Ki.soContorno) {
var Si = function (aj) { return [aj[0] * Li + Mi, aj[1] * Li + Ni]; };
if (Ki.arq && Ba()) {
wb(Ji, Ki.c, Ki.arq, Qi, Li, Mi, Ni, Oi, Pi);
D(Ki.loucas).forEach(function (aj) { Ji.linha(aj[0][0] * Li + Mi, aj[0][2] * Li + Ni, aj[1][0] * Li + Mi, aj[1][2] * Li + Ni, "HID-LOUCA"); });
return;
}
var Ti = []; D(Ki.arq ? Ki.arq.paredes.concat(D(Ki.arq.pilares)) : Ki.paredes).forEach(function (aj) { if (aj && aj.pts) { var bj = Qi ? cf(aj.pts, Qi) : aj.pts; if (bj.length >= 3) Ti.push(bj); } });
Ca(Ti, Qi).forEach(function (aj) { var bj = Si(aj[0]), cj = Si(aj[1]); Ji.linha(bj[0], bj[1], cj[0], cj[1], "HID-CONTEXTO"); });
D(Ki.loucas).forEach(function (aj) { Ji.linha(aj[0][0] * Li + Mi, aj[0][2] * Li + Ni, aj[1][0] * Li + Mi, aj[1][2] * Li + Ni, "HID-LOUCA"); });
return;
}
if (Ki.arq) {
var Ui = Ki.arq;
if (Qi) {
var Vi = function (aj) { return aj.every(function (bj) { return bj[0] >= Qi.x0 && bj[0] <= Qi.x1 && bj[1] >= Qi.z0 && bj[1] <= Qi.z1; }); };
var Wi = function (aj) { var bj = []; D(aj).forEach(function (cj) { if (!cj || !cj.pts) return; if (Vi(cj.pts)) { bj.push(cj); return; } var dj = cf(cj.pts, Qi); if (dj.length < 3) return; var ej = {}; for (var fj in cj) ej[fj] = cj[fj]; ej.pts = dj; ej.comprimento = 0; bj.push(ej); }); return bj; };
var Xi = function (aj) { return D(aj).filter(function (bj) { var cj = F(bj.x, F(bj.cx, NaN)), dj = F(bj.z, F(bj.cz, NaN)); return !(isFinite(cj) && isFinite(dj)) || (cj >= Qi.x0 && cj <= Qi.x1 && dj >= Qi.z0 && dj <= Qi.z1); }); };
Ui = {}; for (var Yi in Ki.arq) Ui[Yi] = Ki.arq[Yi];
Ui.paredes = Wi(Ki.arq.paredes); Ui.pilares = Wi(Ki.arq.pilares); Ui.vaos = Xi(Ki.arq.vaos); Ui.moveis = Xi(Ki.arq.moveis); Ui.ambientes = Xi(Ki.arq.ambientes);
}
var Zi = xb(Ki.c, Ui, Li, Mi, Ni, Oi, null, Pi);
if (Ri) { Da(Ji, Ri, true); Ji.add(Zi.base); Ji.add("</g>"); Ji.add(Zi.nomes); } else Ji.add(Zi.svg);
if (Ji.caixas) Zi.textos.forEach(function (aj) { Ji.caixas.push(aj); });
if (Ji.tb) Zi.caixas.forEach(function (aj) { Ji.tb.push(aj); });
Ji._guias = D(Ji._guias).concat(Zi.guias);
Ki.loucas.forEach(function (aj) { Ji.linha(aj[0][0] * Li + Mi, aj[0][2] * Li + Ni, aj[1][0] * Li + Mi, aj[1][2] * Li + Ni, "HID-LOUCA"); });
return;
}
function _i(aj) { return [aj[0] * Li + Mi, aj[1] * Li + Ni]; }
var $i = []; Ki.paredes.forEach(function (aj) { var bj = Qi ? cf(aj.pts, Qi) : aj.pts; if (bj.length >= 3) $i.push(bj); });
$i.forEach(function (aj) { fb(Ji, aj.map(_i), b.arq.preench, null, 0, "HID-CONTEXTO"); });
Ca($i, Qi).forEach(function (aj) { var bj = _i(aj[0]), cj = _i(aj[1]); Ji.linha(bj[0], bj[1], cj[0], cj[1], "HID-CONTEXTO"); });
Ki.loucas.forEach(function (aj) { Ji.linha(aj[0][0] * Li + Mi, aj[0][2] * Li + Ni, aj[1][0] * Li + Mi, aj[1][2] * Li + Ni, "HID-LOUCA"); });
}
function zb(Ji) { return Math.min(Math.sqrt(Math.pow(Ji[1][0] - Ji[0][0], 2) + Math.pow(Ji[1][1] - Ji[0][1], 2)), Math.sqrt(Math.pow(Ji[3][0] - Ji[0][0], 2) + Math.pow(Ji[3][1] - Ji[0][1], 2))); }
function Ab(Ji) { var Ki = null; b.coresSis.linhas.forEach(function (Li) { if (Li[0] === Ji) Ki = Li[1]; }); return Ki; }
(function () {
var Ji = d("HidCores", "./bimcoreshid.js"); if (!Ji) return;
b.coresSis.linhas.forEach(function (Ki) { var Li = Ji.cor(Ki[0]); if (Li) Ki[1] = Li; });
[["AF", "agua_fria"], ["AQ", "agua_quente"], ["ES", "esgoto"], ["VE", "ventilacao"], ["AP", "pluvial"], ["GAS", "gas"]].forEach(function (Ki) { b.cor[Ki[0]] = Ji.doSistema(Ki[1]); });
})();
function Bb(Ji) {
var Ki = (Ji && (Ji.redeTotal || Ji.rede)) || {}, Li = Ji && Ji.modelo && Ji.modelo.estado; if (Ki._linhasEsp) return Ki._linhasEsp;
var Mi = d("HidCores", "./bimcoreshid.js"), Ni = Mi ? Mi.mapa(Ki, Li) : {};
try { Object.defineProperty(Ki, "_linhasEsp", { value: Ni, enumerable: false }); } catch (Oi) { }
return Ni;
}
function Cb(Ji, Ki, Li, Mi, Ni, Oi, Pi) {
var Qi = Pi || Fb(Ki, Li), Ri = tf(), Si = {}, Ti;
if (!Qi) return;
D(Ki.rede && Ki.rede.pecas).forEach(function (aj) { if (aj.peca === "caixa_inspecao" && Ri && Ri.caixaDeCima && Qi.polys.some(function (bj) { return bj.id === aj.id; })) Si[aj.id] = 1; });
function Ui(aj) { return [aj[0] * Mi + Ni, aj[2] * Mi + Oi]; }
function Vi(aj) { var bj = Ji.E.camadas["HID-" + (O[aj] || "AF") + "-TUBO"]; return bj ? bj.cor : "#000"; }
var Wi = Bb(Ki), Xi = w(), Yi = function (aj, bj, cj) { var dj = (cj != null && Wi[cj]) || Vi(aj); return Xi && Xi.brilho ? Xi.brilho(dj, bj) : dj; };
var Zi = (Xi && Xi.COR_CONEXAO) || "#ececec", _i = { tuboM: 1.3, tuboN: 1.55 };
var $i = { tubo: 0, tuboM: 0.4, tuboN: 0.5, peca: 1, forma: 1, caixa: 2, prumada: 3 };
Qi.polys.slice().sort(function (aj, bj) { return ($i[aj.papel] != null ? $i[aj.papel] : 1) - ($i[bj.papel] != null ? $i[bj.papel] : 1); }).forEach(function (aj) {
if (Si[aj.id] && aj.papel !== "tubo") return;
if (_i[aj.papel]) { fb(Ji, aj.pts.map(Ui), Yi(aj.sistema, _i[aj.papel], aj.id), null, 0, "HID-" + (O[aj.sistema] || "AF") + "-TUBO"); return; }
var bj = aj.papel === "tubo" ? Wi[aj.id] || Vi(aj.sistema) : aj.papel === "prumada" ? Yi(aj.sistema, 1.3, aj.id) : (aj.papel === "caixa" || aj.papel === "grade" ? "#ffffff" : Zi), cj = aj.pts.map(Ui), dj = b.contornoTubo;
if (aj.papel === "tubo" && cj.length === 4) { var ej = Math.min(Math.sqrt(Math.pow(cj[1][0] - cj[0][0], 2) + Math.pow(cj[1][1] - cj[0][1], 2)), Math.sqrt(Math.pow(cj[3][0] - cj[0][0], 2) + Math.pow(cj[3][1] - cj[0][1], 2))); dj = Math.min(dj, ej * b.contornoFrac); }
var fj = aj.papel === "tubo" && cj.length === 4 && zb(cj) < b.tuboFinoMm, gj = Ji.E.camadas["HID-" + (O[aj.sistema] || "AF") + "-TUBO"];
if (aj.papel === "peca" && b.conexaoCorSistema !== false && aj.sistema) { bj = Yi(aj.sistema, b.conexaoTom[0]); }
var hj = aj.papel === "peca" && b.conexaoCorSistema !== false && aj.sistema ? Yi(aj.sistema, b.conexaoTom[1]) : "#000";
fb(Ji, cj, bj, fj ? bj : hj, fj ? Math.max(dj, gj ? gj.mm : dj) : dj, aj.papel === "tubo" || aj.papel === "prumada" ? "HID-" + (O[aj.sistema] || "AF") + "-TUBO" : "HID-CONEXAO");
});
Qi.segs.forEach(function (aj) { if (Si[aj.id]) return; var bj = Ui(aj.a), cj = Ui(aj.b); Ji.linha(bj[0], bj[1], cj[0], cj[1], "HID-CONEXAO"); });
for (Ti in Si) if (Object.prototype.hasOwnProperty.call(Si, Ti)) Ri.caixaDeCima(Ji, Ki, Ti, Mi, Ni, Oi);
}
function Db(Ji, Ki) {
var Li = [];
if (Ji) Ji.polys.forEach(function (Mi) { if (Mi.papel !== "caixa" && Mi.papel !== "peca") return; var Ni = Mi.pts.map(function (Pi) { return Pi[0] * Ki; }), Oi = Mi.pts.map(function (Pi) { return Pi[2] * Ki; }); Li.push([Math.min.apply(null, Ni), Math.min.apply(null, Oi), Math.max.apply(null, Ni), Math.max.apply(null, Oi)]); });
return Li;
}
function Eb(Ji, Ki, Li, Mi) {
var Ni = [];
if (Ji) Ji.polys.forEach(function (Oi) {
if (Oi.papel !== "tubo" && Oi.papel !== "prumada") return;
for (var Pi = 0; Pi < Oi.pts.length; Pi++) { var Qi = Oi.pts[Pi], Ri = Oi.pts[(Pi + 1) % Oi.pts.length]; Ni.push([Qi[0] * Ki + Li, Qi[2] * Ki + Mi, Ri[0] * Ki + Li, Ri[2] * Ki + Mi]); }
});
return Ni;
}
function Fb(Ji, Ki) {
var Li = w(), Mi = x(); if (!Li || !Li.formas) return null;
var Ni = {}; Ki.forEach(function (Vi) { Ni[Vi.id] = 1; });
var Oi = Ji.pv || Ji.pavs[0], Pi = g().K.tolPiso_m;
var Qi = function (Vi) { return Vi === Ji.sis || (Ji.sis === "esgoto" && Vi === "ventilacao"); };
var Ri = Ji.sis === "esgoto" && !D(Ji.rede.trechos).some(function (Vi) { return Vi && Vi.sistema === "pluvial"; });
var Si = function (Vi) { return Qi(Vi.sistema) || (Ri && Vi.sistema === "pluvial" && /ralo/.test(String(Vi.peca || ""))); };
var Ti = { trechos: Ki, conexoes: D(Ji.rede.conexoes).filter(function (Vi) { return Qi(Vi.sistema) && D(Vi.ramos).some(function (Wi) { return Ni[Wi]; }); }),
pecas: D(Ji.rede.pecas).filter(function (Vi) { return Si(Vi) && Vi.y >=(Oi.base != null ? Oi.base : Oi.cota - b.cortePiso) - Pi && Vi.y < (Oi.sup != null ? Oi.sup : Oi.topo) - Pi; }) };
var Ui = null;
try {
Ui = Li.formas(Ti, "alto", [0, -1, 0], { cotasCx: function (Vi, Wi, Xi) { try { return Mi ? Mi.cotasConexao(Vi, Wi, Xi) : null; } catch (Yi) { return null; } },
cotasTubo: function (Vi, Wi) { try { return Mi ? Mi.cotasTubo(Vi, Wi) : null; } catch (Xi) { return null; } } });
} catch (Vi) { Ji.avisos.push("Folha " + I(Ji.n) + ": a forma do nível médio falhou (" + (Vi && Vi.message ? Vi.message : Vi) + "); planta em linha única."); Ui = null; }
return Ui;
}
function Gb(Ji, Ki, Li) {
var Mi = null, Ni = w(); D(Ji.pecas).forEach(function (Qi) { if (Qi.id === Ki) Mi = Qi; });
var Oi = Mi && Ni && Ni.rotuloPeca ? Ni.rotuloPeca(Mi) : null, Pi = Mi ? E(Mi.nome).trim() : "";
return Oi && Pi && /^caixa_(inspecao|gordura|passagem)/.test(E(Mi.peca)) ? (!/^\S+-\d+$/.test(Pi) ? Oi : Li ? Pi : Oi.replace(/^\S+/, Pi)) : Oi;
}
var Hb = [[/bacia-caixa-acoplada/, "bacia_caixa_acoplada"], [/bacia/, "bacia_valvula_ligacao"], [/valvula-descarga/, "valvula_descarga"], [/lavatorio|cuba/, "lavatorio"],
[/ducha-higienica/, "ducha_higienica"], [/chuveiro/, "chuveiro"], [/pia-cozinha/, "pia_cozinha"], [/tanque-lavar/, "tanque"], [/mictorio/, "mictorio"],
[/banheira|hidromassagem/, "banheira"], [/bide/, "bide"], [/lav[ae]r?-?lou[cç]a/, "maquina_lavar_louca"]];
var Ib = { bacia_caixa_acoplada: "bacia_caixa_acoplada", bacia_valvula: "bacia_valvula_ligacao", lavatorio: "lavatorio", chuveiro: "chuveiro", chuveiro_eletrico: "chuveiro", ducha_higienica: "ducha_higienica",
pia_cozinha: "pia_cozinha", maquina_lavar_roupa: "maquina_lavar_roupa", maquina_lavar_louca: "maquina_lavar_louca", mictorio: "mictorio", banheira: "banheira", bide: "bide", torneira_jardim: "torneira_jardim" };
function Jb(Ji) {
var Ki = d("HidAF", "./hidaf.js"), Li = Ji && Ji.inst && Ji.inst.Uso, Mi = null, Ni = null;
if (!Ji || !Ki || !Ki.aparelhoDaFamilia) return null;
try { Mi = Ki.aparelhoDaFamilia(Ji.famId, Ji.tipoId, Li) || null; if (!Mi && Ki.adotadoRA) { Ni = Ki.adotadoRA(Ji.famId, Ji.tipoId, Li); Mi = Ni ? Ni.nome : null; } } catch (Oi) { Mi = null; }
return Mi;
}
function Kb(Ji) {
var Ki = {}, Li = y(), Mi = {};
function Ni(Oi) { var Pi = Jb(Oi); return Pi === "tanque" ? "TANQUE" : Pi === "filtro_bebedouro" ? "BEB" : (Pi && Mi[Ib[Pi]]) || null; }
D(Ji && Ji.familias).forEach(function (Oi) { Ki[Oi.id] = Oi; });
if (Li && Li.alturas) D(Li.alturas.dados).forEach(function (Oi) { Mi[Oi[1]] = Oi[0]; });
return function (Oi) {
var Pi = Ki[Oi]; if (!Pi) return null;
var Qi = E(Pi.famId), Ri;
if (/^hid-(torneira|misturador)$/.test(Qi)) return Ni(Pi) || (/torneira/.test(Qi) ? Mi.torneira_limpeza || null : null);
if (/torneira/.test(Qi)) return /m[aá]quina/i.test(E(Pi.tipoId) + E(Pi.tipoNome)) ? (Mi.maquina_lavar_roupa || null) : (Mi.torneira_limpeza || null);
if (Qi === "hid-misturador-embutir") return "MIST";
if (/tanque-lavar/.test(Qi)) return "TANQUE";
if (!/^hid-/.test(Qi)) { var Si = Ni(Pi); if (Si) return Si; }
for (Ri = 0; Ri < Hb.length; Ri++) if (Hb[Ri][0].test(Qi)) return Mi[Hb[Ri][1]] || null;
if (/bebedouro/.test(Qi)) return "BEB";
if (/caixa-dagua|cisterna|reservatorio/.test(Qi)) return "RES";
return Ni(Pi);
};
}
var Lb = /^hid-(bacia|lavatorio|cuba|chuveiro|ducha|pia|tanque|torneira|mictorio|misturador|bebedouro|bide|banheira)/;
function Mb(Ji) {
if (!Ji) return false; if (Lb.test(E(Ji.famId))) return true;
if (/^hid-/.test(E(Ji.famId))) return false;
var Ki = d("HidKit", "./hidkit.js"), Li = null;
try { Li = Ki && Ki.tipoDaFamilia ? Ki.tipoDaFamilia(Ji.famId, Ji.tipoId) : null; } catch (Mi) { Li = null; }
return !!(Li || Jb(Ji));
}
function Nb(Ji, Ki, Li) {
var Mi = [Li.c[0] - Li.u[0] * Li.L / 2, Li.c[1] - Li.u[1] * Li.L / 2], Ni = [Li.c[0] + Li.u[0] * Li.L / 2, Li.c[1] + Li.u[1] * Li.L / 2];
var Oi = Ni[0] - Mi[0], Pi = Ni[1] - Mi[1], Qi = Ki[0] * Pi - Ki[1] * Oi; if (Math.abs(Qi) < 1e-9) return null;
var Ri = Mi[0] - Ji[0], Si = Mi[1] - Ji[1], Ti = (Ri * Pi - Si * Oi) / Qi, Ui = (Ri * Ki[1] - Si * Ki[0]) / Qi;
return Ti > 1e-6 && Ui >= -1e-6 && Ui <= 1 + 1e-6 ? Ti : null;
}
function Ob(Ji, Ki, Li) {
var Mi = {}, Ni = [], Oi = null; D(Ki && Ki.aparelhos).forEach(function (Qi) { Mi[E(Qi)] = 1; });
D(Ji && Ji.familias).forEach(function (Qi) { if (Mi[E(Qi.id)] && isFinite(+Qi.y)) Ni.push(+Qi.y); });
if (!Ni.length && Ki && Ki.chamada && isFinite(Ki.pavCota)) Ni.push(Ki.pavCota);
if (!Ni.length) return null;
Ni.sort(function (Qi, Ri) { return Qi - Ri; });
var Pi = Ni[Math.floor(Ni.length / 2)];
D(Li).forEach(function (Qi) { if (Pi >= Qi.cota - g().K.tolPiso_m) Oi = Qi; });
return Oi || D(Li)[0] || null;
}
var Pb = { eletrica: 1, bandeja: 1, ar: 1, frigorigeno: 1, dreno: 1 };
function Qb(Ji) {
if (!Ji || !D(Ji.trechos).some(function (Oi) { return Pb[Oi.sistema]; })) return Ji;
var Ki = {}, Li = {}, Mi; for (Mi in Ji) if (Object.prototype.hasOwnProperty.call(Ji, Mi)) Ki[Mi] = Ji[Mi];
D(Ji.trechos).forEach(function (Oi) { Li[Oi.id] = Oi.sistema; });
function Ni(Oi) { return !Pb[Oi.sistema] && !(Oi.trecho && Pb[Li[Oi.trecho]]); }
["trechos", "conexoes", "pecas", "acessorios", "ligacoes", "conectores"].forEach(function (Oi) { if (Array.isArray(Ji[Oi])) Ki[Oi] = Ji[Oi].filter(Ni); });
return Ki;
}
function Rb(Ji, Ki, Li, Mi) {
if (D(Mi).length < 2) return Mi;
var Ni = g().K.tolPiso_m, Oi = {}, Pi = {};
function Qi(Ti) { return Ti.nome + "|" + Ti.cota; }
function Ri(Ti) { var Ui = null; Mi.forEach(function (Vi) { if (Ti >= Vi.cota - Ni) Ui = Vi; }); return Ui || Mi[0]; }
D(Li).forEach(function (Ti) { var Ui = Ob(Ji, Ti, Mi); if (Ui) Oi[Qi(Ui)] = 1; });
D(Ki && Ki.trechos).forEach(function (Ti) { if (!Ti.p1 || !Ti.p2 || Ti.vertical) return; var Ui = Qi(Ri((Ti.p1.y + Ti.p2.y) / 2)); Pi[Ui] = (Pi[Ui] || 0) + Tf(Ti.p1, Ti.p2); });
D(Ki && Ki.pecas).forEach(function (Ti) { var Ui = Qi(Ri(Ti.y)); Pi[Ui] = (Pi[Ui] || 0) + b.limpeza.plantaTuboMinM; });
var Si = Mi.filter(function (Ti) { return Oi[Qi(Ti)] || Pi[Qi(Ti)] >= b.limpeza.plantaTuboMinM; });
if (!Si.length || Si.length === Mi.length) return Mi;
return Si.map(function (Ti, Ui) { return { nome: Ti.nome, cota: Ti.cota, topo: Ui + 1 < Si.length ? Si[Ui + 1].cota : Infinity, base: Ui ? Ti.cota - b.cortePiso : -Infinity, sup: Ui + 1 < Si.length ? Si[Ui + 1].cota - b.cortePiso : Infinity }; });
}
function Sb(Ji, Ki, Li) {
var Mi = {}, Ni;
D(Ki).forEach(function (Oi) { var Pi = Ob(Ji, Oi, Li); if (Pi) Mi[Pi.nome + "|" + Pi.cota] = 1; });
Ni = D(Li).filter(function (Oi) { return Mi[Oi.nome + "|" + Oi.cota]; });
if (!Ni.length) return Li;
return Ni.map(function (Oi, Pi) { return { nome: Oi.nome, cota: Oi.cota, topo: Pi + 1 < Ni.length ? Ni[Pi + 1].cota : Infinity, base: Pi ? Oi.cota - b.cortePiso : -Infinity, sup: Pi + 1 < Ni.length ? Ni[Pi + 1].cota - b.cortePiso : Infinity }; });
}
function Tb(Ji, Ki, Li) {
var Mi = b.folgaAmb, Ni = Li.base != null ? Li.base : Li.cota - b.cortePiso, Oi = Li.sup != null ? Li.sup : Li.topo, Pi = g().K.tolPiso_m, Qi = 0;
function Ri(Si) { return Si.x >= Ki.x0 - Mi && Si.x <= Ki.x1 + Mi && Si.z >= Ki.z0 - Mi && Si.z <= Ki.z1 + Mi && Si.y >= Ni - Pi && Si.y < Oi; }
D(Ji.rede && Ji.rede.ligacoes).forEach(function (Si) { if (Si.tipo === "aparelho" && Ri(Si)) Qi++; });
D(Ji.rede && Ji.rede.pecas).forEach(function (Si) { if (Si.sistema === "esgoto" && /^(ralo|caixa_sifonada)/.test(E(Si.peca)) && Ri(Si)) Qi++; });
return Qi > 0;
}
function Ub(Ji, Ki, Li) {
var Mi = Ob(Ji.modelo && Ji.modelo.estado, Ki, Ji.pavs);
if (Mi) return Mi.nome === Li.nome && Mi.cota === Li.cota;
return Tb(Ji, Ki, Li);
}
function Vb(Ji) {
var Ki = 0; D(Ji && Ji.trs).forEach(function (Mi) { if (!Mi.passante) Ki += Tf(Mi.p1, Mi.p2); });
var Li = D(Ji && Ji.itens).filter(function (Mi) { return Mi.tipo === "peca"; }).length + D(Ji && Ji.acess).length;
return Ki < b.limpeza.tuboMinM && Li === 0;
}
function Wb(Ji, Ki, Li, Mi, Ni) {
var Oi = 0; D(Ki).forEach(function (Ti) { if (!Ti.vertical) Oi += Tf(Ti.p1, Ti.p2); });
if (Oi >= b.limpeza.plantaTuboMinM) return true;
var Pi = Li.base != null ? Li.base : Li.cota, Qi = Li.sup != null ? Li.sup : Li.topo, Ri = g().K.tolPiso_m, Si = false;
D(Ji.rede && Ji.rede.ligacoes).forEach(function (Ti) { if (Ti.tipo !== "peca" && Ti.y >= Pi - Ri && Ti.y < Qi) Si = true; });
D(Ji.rede && Ji.rede.pecas).forEach(function (Ti) { if (Ti.y >= Pi - Ri && Ti.y < Qi) Si = true; });
if (!Si) Mi.push("Planta de " + (M[Ni] || Ni) + " - " + Li.nome + ": só " + J(Oi, 2) + " m de tubo horizontal e nenhuma peça (folha quase vazia) - suprimida.");
return Si;
}
function Xb(Ji) {
return Ji.trs.map(function (Ki) { return E(Ki.id); }).sort().join(",") + "|" + Ji.pts.map(function (Ki) { return E(Ki.alvo) + "@" + E(Ki.trecho); }).sort().join(",");
}
var Yb = /t[eê]\s+de\s+redu[cç][aã]o[^\n]*(esgoto|pluvial|ventila)|(esgoto|pluvial|ventila)[^\n]*t[eê]\s+de\s+redu[cç][aã]o/i;
function Zb(Ji, Ki) {
var Li = D(Ji).filter(function (Ni) { var Oi = Ni && Ni.ret; return Oi && [Oi.x0, Oi.y0, Oi.x1, Oi.y1].every(function (Pi) { return isFinite(+Pi); }) && Math.abs(Oi.x1 - Oi.x0) > 0 && Math.abs(Oi.y1 - Oi.y0) > 0; });
Li = Li.map(function (Ni, Oi) { return { ch: Ni, i: Oi, nn: F(Ni.numero, Infinity) }; }).sort(function (Ni, Oi) { return Ni.nn - Oi.nn || Ni.i - Oi.i; });
var Mi = g().K.tolPiso_m;
return Li.map(function (Ni, Oi) {
var Pi = Ni.ch, Qi = Pi.ret, Ri = Math.min(Qi.x0, Qi.x1), Si = Math.max(Qi.x0, Qi.x1), Ti = Math.min(Qi.y0, Qi.y1), Ui = Math.max(Qi.y0, Qi.y1), Vi = F(Pi.nivelCota, null);
var Wi = D(Ki && Ki.familias).filter(function (Yi) {
if (!Lb.test(E(Yi.famId)) || !(Yi.x >= Ri && Yi.x <= Si && Yi.z >= Ti && Yi.z <= Ui)) return false;
return Vi == null || !isFinite(+Yi.y) || (Yi.y >= Vi - Mi && Yi.y < Vi + b.chamadaFaixaM);
}).map(function (Yi) { return Yi.id; });
var Xi = D(Pi.sistemas).filter(function (Yi) { return typeof Yi === "string" && Yi; });
return { id: "ch-" + E(Pi.id), nome: E(Pi.nome).trim().toUpperCase() || ("DETALHE " + (Oi + 1)), x0: Ri, x1: Si, z0: Ti, z1: Ui, aparelhos: Wi, ambienteBim: null, pavCota: Vi,
chamada: E(Pi.id), numero: E(Pi.numero) || String(Oi + 1), sistemas: Xi };
});
}
var _b = { agua: ["agua_fria", "agua_quente"], esgoto: ["esgoto", "ventilacao"], pluvial: ["pluvial"], gas: ["gas"] };
var $b = [];
var ac = {};
function bc(Ji) { var Ki = function (Li) { return Math.round(F(Li, 0) * 1000); }; return H(E(Ji.pv && Ji.pv.nome) + "|" + Ki(Ji.parede.c[0]) + "," + Ki(Ji.parede.c[1]) + "|" + Ji.lado + "|" + F(Ji.jp, 0)); }
function cc(Ji, Ki) {
if (!Ki || Ki.recorteChamada || !Ki.parede || !Ki.parede.c) return;
var Li = bc(Ki); if (ac[Li] == null) ac[Li] = Ji._nVistaRv; Ji.add('<g data-elev-ref="' + Li + '"></g>');
}
function dc(Ji, Ki) {
var Li = b.marcaElev;
return D(Ji).filter(function (Mi) { return Mi && Mi.parede && Mi.parede.c && Mi.parede.n && Mi.faixa; }).map(function (Mi) {
var Ni = Mi.parede, Oi = (Mi.faixa[0] + Mi.faixa[1]) / 2, Pi = Ni.n[0] * Mi.lado, Qi = Ni.n[1] * Mi.lado, Ri = F(Ni.esp, 0) / 2 * Ki + Li.afasta + Li.r;
var Si = (Ni.c[0] + Ni.u[0] * Oi) * Ki + Pi * Ri, Ti = (Ni.c[1] + Ni.u[1] * Oi) * Ki + Qi * Ri, Ui = Li.r + Li.ponta;
return { chave: bc(Mi), cx: Si, cy: Ti, vx: -Pi, vy: -Qi, ux: Ni.u[0], uy: Ni.u[1], box: [Si - Ui, Ti - Ui, Si + Ui, Ti + Ui] };
}).reduce(function (Mi, Ni) {
var Oi = Li.r + Li.ponta, Pi = function (Ui) { return Mi.some(function (Vi) { return Math.hypot(Vi.cx - Ui.cx, Vi.cy - Ui.cy) < 2 * Oi + 1; }); }, Qi = Ni.cx, Ri = Ni.cy;
for (var Si = 1; Si <= 8 && Pi(Ni); Si++) { var Ti = Math.ceil(Si / 2) * Oi * (Si % 2 ? 1 : -1); Ni.cx = Qi + Ni.ux * Ti; Ni.cy = Ri + Ni.uy * Ti; }
Ni.box = [Ni.cx - Oi, Ni.cy - Oi, Ni.cx + Oi, Ni.cy + Oi]; Mi.push(Ni); return Mi;
}, []);
}
function ec(Ji, Ki, Li, Mi) {
var Ni = b.marcaElev;
D(Ki).forEach(function (Oi) {
var Pi = Oi.cx + Li, Qi = Oi.cy + Mi, Ri = -Oi.vy, Si = Oi.vx, Ti = Math.cos(Ni.abre), Ui = Math.sin(Ni.abre), Vi = Ni.r + Ni.ponta;
Ji.add('<g data-elev-marca="' + Oi.chave + '">');
Ji.cheio([[Pi + Oi.vx * Vi, Qi + Oi.vy * Vi], [Pi + (Oi.vx * Ti + Ri * Ui) * Ni.r, Qi + (Oi.vy * Ti + Si * Ui) * Ni.r], [Pi + (Oi.vx * Ti - Ri * Ui) * Ni.r, Qi + (Oi.vy * Ti - Si * Ui) * Ni.r]], "#000");
Ji.add('<circle cx="' + G(Pi) + '" cy="' + G(Qi) + '" r="' + G(Ni.r) + '" fill="#fff" stroke="#000" stroke-width="' + Ni.linhaMm + '"/>');
Ji.linha(Pi - Ni.r, Qi, Pi + Ni.r, Qi, "HID-TITULO-FINO");
Ji.texto(Pi, Qi - Ni.r * 0.22, "~n", Ni.h, { al: "C", attr: ' data-elev-num="1"' });
Ji.texto(Pi, Qi + Ni.r * 0.62, "~f", Ni.h, { al: "C", attr: ' data-elev-folha="1"' });
Ji.add("</g>");
});
}
function fc(Ji) {
var Ki = {};
Ji.forEach(function (Li) { var Mi = /data-elev-ref="([^"]*)"/g, Ni; while (Li.svg && (Ni = Mi.exec(Li.svg))) if (!Ki[Ni[1]]) Ki[Ni[1]] = Li.rotulo; });
Ji.forEach(function (Li) {
if (!Li.svg || Li.svg.indexOf("data-elev-marca") < 0) return;
gc(Li, function (Mi) { return Mi.replace(/<g data-elev-marca="([^"]*)">([\s\S]*?)<\/g>/g, function (Ni, Oi, Pi) {
if (!Ki[Oi] || ac[Oi] == null) return "";
return '<g data-elev-marca="' + Oi + '">' + Pi.replace(/(data-elev-num="1"[^>]*>)~n</, "$1" + ac[Oi] + "<").replace(/(data-elev-folha="1"[^>]*>)~f</, "$1" + Ki[Oi] + "<") + "</g>";
}); });
});
}
function gc(Ji, Ki) { var Li = Ji.svgBase === Ji.svg; Ji.svg = Ki(Ji.svg); if (Ji.svgBase) Ji.svgBase = Li ? Ji.svg : Ki(Ji.svgBase); }
function hc(Ji, Ki, Li, Mi, Ni, Oi) {
var Pi = b.marcaCh, Qi = Li.base != null ? Li.base : Li.cota - b.cortePiso, Ri = Li.sup != null ? Li.sup : Li.topo;
D(Ki.ambientes).forEach(function (Si) {
if (!Si || !Si.chamada) return;
if (isFinite(Si.pavCota) && !(Si.pavCota >= Qi - 0.05 && Si.pavCota < Ri)) return;
var Ti = Si.x0 * Mi + Ni, Ui = Si.x1 * Mi + Ni, Vi = Si.z0 * Mi + Oi, Wi = Si.z1 * Mi + Oi;
Ji.add('<rect x="' + G(Ti) + '" y="' + G(Vi) + '" width="' + G(Ui - Ti) + '" height="' + G(Wi - Vi) + '" rx="' + Pi.raio + '" ry="' + Pi.raio + '" fill="none" stroke="' + Pi.cor + '" stroke-width="' + Pi.mm + '" stroke-dasharray="' + Pi.traco + '" data-chamada="' + H(Si.chamada) + '"/>');
var Xi = Ui + Pi.afasta + Pi.r, Yi = Vi - Pi.afasta - Pi.r, Zi = $b.length;
$b.push({ id: Si.id, nome: E(Si.nome).toUpperCase() });
Ji.add('<line x1="' + G(Ui) + '" y1="' + G(Vi) + '" x2="' + G(Xi - Pi.r * Math.SQRT1_2) + '" y2="' + G(Yi + Pi.r * Math.SQRT1_2) + '" stroke="#000" stroke-width="' + Pi.linhaMm + '"/>');
Ji.circ(Xi, Yi, Pi.r, "HID-TITULO-FINO"); Ji.linha(Xi - Pi.r, Yi, Xi + Pi.r, Yi, "HID-TITULO-FINO");
Ji.texto(Xi, Yi - Pi.r * 0.25, E(Si.numero || (Zi + 1)), Pi.hNum, { al: "C", attr: ' data-chamada-num="1"' });
Ji.texto(Xi, Yi + Pi.r * 0.62, "~" + Zi.toString(36), Pi.hFolha, { al: "C", attr: ' data-chamada-folha="' + H(Si.id) + '"' });
});
}
function ic(Ji) {
var Ki = {};
Ji.forEach(function (Li) { D(Li.ambIds).concat(D(Li.ambGrupos)).forEach(function (Mi) { if (Mi && !Ki[Mi]) Ki[Mi] = Li.rotulo; }); });
$b.forEach(function (Li) { if (Ki[Li.id]) return; Ji.forEach(function (Mi) { if (!Ki[Li.id] && Li.nome && E(Mi.titulo).toUpperCase().indexOf(Li.nome) >= 0) Ki[Li.id] = Mi.rotulo; }); });
Ji.forEach(function (Li) { if (!Li.svg || Li.svg.indexOf("data-chamada-folha") < 0) return;
gc(Li, function (Mi) { return Mi.replace(/(data-chamada-folha="([^"]*)"[^>]*>)([^<~]*)~[0-9a-z]+</g, function (Ni, Oi, Pi, Qi) { var Ri = Ki[Pi] || Ki[Pi.replace(/\|[^|]*$/, "")]; return !Ri && /VER FOLHA/.test(Qi) ? Oi + "<" : Oi + Qi + (Ri || "-") + "<"; }); }); });
}
function jc(Ji, Ki, Li, Mi) {
var Ni = {}; D(Ki && Ki.conectoresLivres).forEach(function (Oi) { Ni[E(Oi && Oi.id != null ? Oi.id : Oi)] = 1; });
D(Ji).forEach(function (Oi) {
if (!Oi || !Oi.ambienteBim) return; var Pi = {};
D(Ki && Ki.conectores).forEach(function (Ti) {
if (D(Oi.aparelhos).indexOf(Ti.famInst) < 0 || !/^(agua_fria|agua_quente|esgoto)$/.test(E(Ti.sistema))) return;
var Ui = Pi[Ti.sistema] = Pi[Ti.sistema] || { n: 0, com: 0, fam: Ti.famInst }; Ui.n++;
if (!Ni[E(Ti.id)] || D(Ki.trechos).some(function (Vi) { return Vi.sistema === Ti.sistema && (Tf(Vi.p1, Ti) < b.ambPontaM || Tf(Vi.p2, Ti) < b.ambPontaM); })) Ui.com++;
});
if (!Pi.agua_fria && !Pi.esgoto) return;
if (Pi.agua_fria && !Pi.agua_quente) Pi.agua_quente = { n: 0, com: Pi.agua_fria.com, fam: Pi.agua_fria.fam };
var Qi = [], Ri = null;
Object.keys(Pi).forEach(function (Ti) { if (Pi[Ti].com) return; (Oi.semSis = Oi.semSis || {})[Ti] = 1; if (Ti !== "agua_quente") { Qi.push(Ti === "esgoto" ? "esgoto" : "água fria"); Ri = Ri || Pi[Ti].fam; } });
if (Qi.length && Mi) { var Si = ""; try { Si = Li ? E(Li(Ri)) : ""; } catch (Ti) { Si = ""; } Mi.push(E(Oi.nome) + ": " + (Si ? "ponto " + Si : "aparelho") + " sem tubo de " + Qi.sort().join(" e ") + ". Ligue no modelo para o cômodo ganhar o isométrico."); }
});
return Ji;
}
function kc(Ji, Ki) {
var Li = Ji && Ji.semSis; if (Li && D(Ki).length && D(Ki).every(function (Ni) { return Li[Ni] || (Ni === "ventilacao" && Li.esgoto); })) return false;
var Mi = D(Ji && Ji.sistemas); if (!Mi.length) return true;
return D(Ki).some(function (Ni) { return Mi.indexOf(Ni) >= 0 || (Ni === "ventilacao" && Mi.indexOf("esgoto") >= 0); });
}
function lc(Ji, Ki) {
return D(Ji && Ji.ambientes).some(function (Li) { return Li && Li.calc && D(Li.calc.contorno).length >= 3 && (Ki == null || Math.abs(F(Li.calc.base, 0) - Ki) <= b.ambExterno.nivelM); });
}
function mc(Ji, Ki) {
var Li = D(Ji && Ji.familias).filter(Mb), Mi = [], Ni = {}, Oi = pb();
D(Ji && Ji.caixas).forEach(function (Zi) { try { if (Zi && Zi.tipo === "parede" && Oi && Oi.ehMuro && Oi.ehMuro(Zi)) Ni[Zi.id] = 1; } catch (_i) { } });
var Pi = D(Ki).length ? Ki : [{ nome: "", cota: -Infinity, topo: Infinity }];
var Qi = d("HidKit", "./hidkit.js");
function Ri(Zi) { var _i = null; try { _i = Qi && Qi._int && Qi._int.ambienteDe ? Qi._int.ambienteDe(Ji, Zi) : null; } catch ($i) { _i = null; } return _i; }
Li.forEach(function (Zi) {
var _i = null; Pi.forEach(function (ij) { if (Zi.y >= ij.cota - g().K.tolPiso_m) _i = ij; });
var $i = db(Ji, _i && isFinite(_i.cota) ? _i : null), aj = [Zi.x, Zi.z], bj = [], cj = false, dj = 0;
[[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (ij) {
var jj = null, kj = null; $i.forEach(function (lj) { var mj = Nb(aj, ij, lj); if (mj != null && (jj == null || mj < jj)) { jj = mj; kj = lj.id; } });
if (jj == null || Ni[kj]) cj = true;
if (jj == null) dj++;
bj.push(jj == null ? b.ambFolga : jj);
});
if (dj === 4 && !/^hid-/.test(E(Zi.famId)) && !Ri(Zi)) return;
var ej = { x0: Zi.x - bj[1], x1: Zi.x + bj[0], z0: Zi.z - bj[3], z1: Zi.z + bj[2] }, fj = null;
var gj = _i && isFinite(_i.cota) ? _i.cota : null;
Mi.forEach(function (ij) { if (!fj && ij.pvc === gj && Math.abs(ij.x0 - ej.x0) < b.ambTol && Math.abs(ij.x1 - ej.x1) < b.ambTol && Math.abs(ij.z0 - ej.z0) < b.ambTol && Math.abs(ij.z1 - ej.z1) < b.ambTol) fj = ij; });
if (!fj) { fj = { x0: ej.x0, x1: ej.x1, z0: ej.z0, z1: ej.z1, fams: [], tipos: {}, pvc: gj, pts: [], soJardim: true, fora: false }; Mi.push(fj); }
var hj = Jb(Zi); fj.fams.push(Zi.id); fj.tipos[E(Zi.famId) + " " + E(hj)] = 1; fj.pts.push([Zi.x, Zi.z]); if (cj) fj.fora = true; if (hj !== "torneira_jardim") fj.soJardim = false;
});
var Si = {};
Mi.forEach(function (Zi) {
var _i = Object.keys(Zi.tipos).join(" ");
Zi.base = /bacia|mictorio|chuveiro|banheira/.test(_i) ? (/mictorio/.test(_i) && !/bacia/.test(_i) ? "SANITÁRIO" : "BANHEIRO") : /pia[-_]cozinha/.test(_i) ? "COZINHA" : /tanque|torneira|maquina_lavar_roupa/.test(_i) ? "ÁREA DE SERVIÇO" : "AMBIENTE";
});
var Ti = {}, Ui = d("HidKit", "./hidkit.js");
Mi.forEach(function (Zi) {
var _i = null; D(Ji.familias).forEach(function (kj) { if (kj.id === Zi.fams[0]) _i = kj; });
try { Zi.bim = _i && Ui && Ui._int && Ui._int.ambienteDe ? Ui._int.ambienteDe(Ji, _i) : null; } catch (kj) { Zi.bim = null; }
if (Zi.bim && !E(Zi.bim.nome).trim()) Zi.bim = null;
if (Zi.bim) {
var $i = Zi.bim.calc ? D(Zi.bim.calc.contorno) : [];
if ($i.length >= 3) {
var aj = $i.map(function (kj) { return kj.x; }), bj = $i.map(function (kj) { return kj.z; }), cj = Zi.pts.map(function (kj) { return kj[0]; }), dj = Zi.pts.map(function (kj) { return kj[1]; }), ej = b.ambFolgaBim, fj = b.ambMeiaParede;
var gj = Math.min.apply(null, aj), hj = Math.max.apply(null, aj), ij = Math.min.apply(null, bj), jj = Math.max.apply(null, bj);
if (Zi.x0 < gj - ej) Zi.x0 = Math.min(gj - fj, Math.min.apply(null, cj)); if (Zi.x1 > hj + ej) Zi.x1 = Math.max(hj + fj, Math.max.apply(null, cj));
if (Zi.z0 < ij - ej) Zi.z0 = Math.min(ij - fj, Math.min.apply(null, dj)); if (Zi.z1 > jj + ej) Zi.z1 = Math.max(jj + fj, Math.max.apply(null, dj));
}
}
Zi.externo = !Zi.bim && (Zi.soJardim || (lc(Ji, Zi.pvc) && (Zi.fora || (Zi.x1 - Zi.x0) * (Zi.z1 - Zi.z0) > b.ambExterno.areaM2)));
if (!Zi.externo) Si[Zi.base] = (Si[Zi.base] || 0) + 1;
});
var Vi = Mi.sort(function (Zi, _i) { return Zi.z0 - _i.z0 || Zi.x0 - _i.x0; }).map(function (Zi, _i) {
var $i = b.folgaAmb, aj = Zi.bim;
if (Zi.externo) {
var bj = Zi.pts.map(function (dj) { return dj[0]; }), cj = Zi.pts.map(function (dj) { return dj[1]; });
return { id: "amb" + (_i + 1), nome: "ÁREA EXTERNA", externo: true, x0: Math.min.apply(null, bj) - $i, x1: Math.max.apply(null, bj) + $i, z0: Math.min.apply(null, cj) - $i, z1: Math.max.apply(null, cj) + $i, aparelhos: Zi.fams, pavCota: Zi.pvc };
}
Ti[Zi.base] = (Ti[Zi.base] || 0) + 1;
if (aj) return { id: "amb" + (_i + 1), nome: E(aj.nome).trim().toUpperCase(), x0: Zi.x0 - $i, x1: Zi.x1 + $i, z0: Zi.z0 - $i, z1: Zi.z1 + $i, aparelhos: Zi.fams, ambienteBim: aj.id || null, pavCota: Zi.pvc };
return { id: "amb" + (_i + 1), nome: Zi.base + (Si[Zi.base] > 1 ? " " + Ti[Zi.base] : ""), x0: Zi.x0 - $i, x1: Zi.x1 + $i, z0: Zi.z0 - $i, z1: Zi.z1 + $i, aparelhos: Zi.fams, pavCota: Zi.pvc };
});
var Wi = {}, Xi = {};
Vi = Vi.filter(function (Zi) {
if (!Zi.externo) return true; var _i = E(Zi.pavCota), $i = Xi[_i]; if (!$i) { Xi[_i] = Zi; return true; }
$i.x0 = Math.min($i.x0, Zi.x0); $i.x1 = Math.max($i.x1, Zi.x1); $i.z0 = Math.min($i.z0, Zi.z0); $i.z1 = Math.max($i.z1, Zi.z1); $i.aparelhos = $i.aparelhos.concat(Zi.aparelhos); return false;
});
Vi = Vi.filter(function (Zi) {
if (!Zi.ambienteBim) return true;
var _i = Zi.ambienteBim + "|" + Zi.pavCota, $i = Wi[_i];
if (!$i) { Wi[_i] = Zi; return true; }
$i.x0 = Math.min($i.x0, Zi.x0); $i.x1 = Math.max($i.x1, Zi.x1); $i.z0 = Math.min($i.z0, Zi.z0); $i.z1 = Math.max($i.z1, Zi.z1); $i.aparelhos = $i.aparelhos.concat(Zi.aparelhos);
return false;
});
Vi = Vi.filter(function (Zi) {
if (Zi.ambienteBim || Zi.externo) return true;
var _i = (Zi.x0 + Zi.x1) / 2, $i = (Zi.z0 + Zi.z1) / 2, aj = Vi.filter(function (bj) { return bj !== Zi && bj.ambienteBim && bj.pavCota === Zi.pavCota && _i >= bj.x0 && _i <= bj.x1 && $i >= bj.z0 && $i <= bj.z1; })[0];
if (!aj) return true;
aj.x0 = Math.min(aj.x0, Zi.x0); aj.x1 = Math.max(aj.x1, Zi.x1); aj.z0 = Math.min(aj.z0, Zi.z0); aj.z1 = Math.max(aj.z1, Zi.z1); aj.aparelhos = aj.aparelhos.concat(Zi.aparelhos);
return false;
});
var Yi = d("HidCaderno", "./hidcaderno.js");
return Yi && Yi.unificarAmbientes ? Yi.unificarAmbientes(Vi) : Vi;
}
function nc(Ji, Ki) { var Li = E(Ji).toUpperCase(); return Ki ? (Li === "PAREDE" ? "PAREDE " + Ki : Li + " - PAREDE " + Ki) : Li; }
function oc(Ji) { var Ki = ""; Ji = Ji + 1; while (Ji > 0) { Ki = String.fromCharCode(65 + (Ji - 1) % 26) + Ki; Ji = Math.floor((Ji - 1) / 26); } return Ki; }
function pc(Ji, Ki, Li, Mi, Ni) {
var Oi = Ki.esp / 2 + b.faixaParede, Pi = Ki.c[0] + Ki.u[0] * (Mi || 0) + Ki.n[0] * Li * Oi, Qi = Ki.c[1] + Ki.u[1] * (Mi || 0) + Ki.n[1] * Li * Oi, Ri = null, Si = Infinity;
Ji.forEach(function (Ti) { var Ui = (Ti.x1 - Ti.x0) * (Ti.z1 - Ti.z0); if (!Ti.externo && Ui < Si && Pi >= Ti.x0 && Pi <= Ti.x1 && Qi >= Ti.z0 && Qi <= Ti.z1) { Si = Ui; Ri = Ti.nome; } });
return Ri || (Ni ? "ÁREA EXTERNA" : "PAREDE");
}
function qc(Ji, Ki, Li, Mi) {
var Ni = b.ladoParede, Oi = d("ArqGeo", "./arqgeo.js"), Pi = Li.L / 2, Qi = [], Ri = null, Si = Li.esp / 2 + Ni.dentroM, Ti = Math.max(2, Math.ceil(Li.L / Ni.passoM)), Ui, Vi = [], Wi = -Pi;
function Xi($i) { var aj = [Li.c[0] + Li.u[0] * $i + Li.n[0] * Mi * Si, Li.c[1] + Li.u[1] * $i + Li.n[1] * Mi * Si], bj = null; Ji.forEach(function (cj) { if (!bj && Oi.pontoEmPol(aj, cj.pts)) bj = cj; }); return bj; }
function Yi($i, aj) { return { id: null, nome: pc(Ki, Li, Mi, ($i + aj) / 2, Ji.length > 0), a: $i, b: aj }; }
if (Oi && Ji.length) for (Ui = 0; Ui <= Ti; Ui++) {
var Zi = -Pi + Li.L * Ui / Ti, _i = Xi(Zi);
if (!_i) continue;
if (Ri && Ri.id === _i.id && Zi - Ri.b <= Ni.juntaM) { Ri.b = Zi; continue; }
Ri = { id: _i.id, nome: E(_i.nome).toUpperCase(), a: Zi, b: Zi }; Qi.push(Ri);
}
Qi = Qi.filter(function ($i) { return $i.b - $i.a >= Ni.minM; });
if (!Qi.length) return [Yi(-Pi, Pi)];
Qi.forEach(function ($i, aj) {
var bj = aj ? Qi[aj - 1] : null;
if (!bj) { if ($i.a + Pi <= Ni.juntaM) $i.a = -Pi; }
else if ($i.a - bj.b <= Ni.juntaM) $i.a = bj.b = ($i.a + bj.b) / 2;
if (aj === Qi.length - 1 && Pi - $i.b <= Ni.juntaM) $i.b = Pi;
});
Qi.forEach(function ($i) { if ($i.a - Wi >= Ni.minM) Vi.push(Yi(Wi, $i.a)); Vi.push($i); Wi = $i.b; });
if (Pi - Wi >= Ni.minM) Vi.push(Yi(Wi, Pi));
Vi.forEach(function ($i, aj) { if (!aj) $i.a = -Pi; if (aj === Vi.length - 1) $i.b = Pi; else $i.b = Vi[aj + 1].a = ($i.b + Vi[aj + 1].a) / 2; });
return Vi;
}
function rc(Ji, Ki, Li) {
var Mi = {}, Ni = {};
Ji.forEach(function (Oi, Pi) { [1, -1].forEach(function (Qi) {
var Ri = Oi.n[0] * Qi, Si = Oi.n[1] * Qi, Ti = Math.round(Math.atan2(-Ri, Si) * 1000) / 1000;
if (Ti < -0.001) Ti += Math.PI * 2;
Ki[Pi + "|" + Qi].forEach(function (Ui, Vi) {
if (Li && Li[Pi + "|" + Qi + "|" + Vi]) return;
var Wi = (Ui.a + Ui.b) / 2, Xi = Oi.c[0] + Oi.u[0] * Wi, Yi = Oi.c[1] + Oi.u[1] * Wi;
(Mi[Ui.nome] = Mi[Ui.nome] || []).push({ k: Pi + "|" + Qi + "|" + Vi, giro: Ti, s: Xi * Si - Yi * Ri });
});
}); });
Object.keys(Mi).forEach(function (Oi) { Mi[Oi].sort(function (Pi, Qi) { return Pi.giro - Qi.giro || Pi.s - Qi.s; }).forEach(function (Pi, Qi) { Ni[Pi.k] = oc(Qi); }); });
return Ni;
}
function sc(Ji, Ki, Li, Mi) {
var Ni = Ki(Ji.p1), Oi = Ki(Ji.p2), Pi = Math.min(Ni, Oi), Qi = Math.max(Ni, Oi), Ri = {}, Si;
if (Qi < Li - 1e-6 || Pi > Mi + 1e-6 || (Qi - Pi > 1e-3 && Math.min(Qi, Mi) - Math.max(Pi, Li) < b.ladoParede.passoM)) return null;
if (Pi >= Li - 1e-6 && Qi <= Mi + 1e-6) return Ji;
function Ti(Ui) { var Vi = (Ui - Ni) / (Oi - Ni); return { x: Ji.p1.x + (Ji.p2.x - Ji.p1.x) * Vi, y: Ji.p1.y + (Ji.p2.y - Ji.p1.y) * Vi, z: Ji.p1.z + (Ji.p2.z - Ji.p1.z) * Vi }; }
if (Qi - Pi <= 1e-3) return Ji;
for (Si in Ji) if (Object.prototype.hasOwnProperty.call(Ji, Si)) Ri[Si] = Ji[Si];
Ri.p1 = Ni < Li ? Ti(Li) : (Ni > Mi ? Ti(Mi) : Ji.p1); Ri.p2 = Oi < Li ? Ti(Li) : (Oi > Mi ? Ti(Mi) : Ji.p2);
return Ri;
}
var tc = /caixa-(inspecao|gordura|passagem|areia)|ed-inspecao|terminal|fossa|sumidouro/;
function uc(Ji) {
var Ki = Ji && Ji.modelo, Li = Ki && Ki.estado, Mi = d("HidKit", "./hidkit.js"), Ni;
if (!Li || !(Mi && Mi._int && Mi._int.ambienteDe)) return function () { return null; };
Ni = Ki._hidDonos; if (!Ni || Ni.est !== Li) { Ni = Ki._hidDonos = { est: Li, fam: {}, d: {} }; D(Li.familias).forEach(function (Oi) { Ni.fam[Oi.id] = Oi; }); }
return function (Oi) {
var Pi = E(Oi), Qi = null; if (Object.prototype.hasOwnProperty.call(Ni.d, Pi)) return Ni.d[Pi];
try { Qi = Ni.fam[Pi] ? Mi._int.ambienteDe(Li, Ni.fam[Pi]) : null; } catch (Ri) { Qi = null; }
return (Ni.d[Pi] = Qi && Qi.id != null ? String(Qi.id) : null);
};
}
function vc(Ji, Ki, Li, Mi, Ni, Oi) {
var Pi = b.ladoParede.noM, Qi = {}, Ri = [], Si = {}, Ti = {}, Ui = {}, Vi = {}, Wi = {}, Xi = [], Yi = true;
function Zi(gj) { while (Si[gj] !== gj) { Si[gj] = Si[Si[gj]]; gj = Si[gj]; } return gj; }
function _i(gj, hj) { return gj.id + (Tf(gj.p1, hj) <= Tf(gj.p2, hj) ? "|1" : "|2"); }
function $i(gj, hj) { return Zi(gj.id + "|" + hj); }
function aj(gj, hj) { var ij = hj.p2.x - hj.p1.x, jj = hj.p2.y - hj.p1.y, kj = hj.p2.z - hj.p1.z, lj = ij * ij + jj * jj + kj * kj, mj = lj ? ((gj.x - hj.p1.x) * ij + (gj.y - hj.p1.y) * jj + (gj.z - hj.p1.z) * kj) / lj : 0; return mj > 0 && mj < 1 && Tf(gj, { x: hj.p1.x + ij * mj, y: hj.p1.y + jj * mj, z: hj.p1.z + kj * mj }) <= Pi; }
function bj(gj, hj) { return $i(gj, 1) === hj || $i(gj, 2) === hj || Ti[gj.id].some(function (ij) { return Zi(ij) === hj; }); }
D(Ji).forEach(function (gj) { if (Math.abs(Ni(gj.p1).d) <= Oi && Math.abs(Ni(gj.p2).d) <= Oi) { Qi[gj.id] = gj; Ri.push(gj); Si[gj.id + "|1"] = gj.id + "|1"; Si[gj.id + "|2"] = gj.id + "|2"; Ti[gj.id] = []; } });
Ri.forEach(function (gj) { Ri.forEach(function (hj) {
if (gj === hj || gj.sistema !== hj.sistema) return;
[1, 2].forEach(function (ij) { var jj = gj["p" + ij]; if (Tf(jj, hj.p1) <= Pi) Si[$i(gj, ij)] = $i(hj, 1); else if (Tf(jj, hj.p2) <= Pi) Si[$i(gj, ij)] = $i(hj, 2); else if (aj(jj, hj)) Ti[hj.id].push(gj.id + "|" + ij); });
}); });
D(Ki).forEach(function (gj) { var hj = Qi[gj.trecho], ij = Qi[gj.novoId]; if (hj && ij && gj.centro) Si[Zi(_i(hj, gj.centro))] = Zi(_i(ij, gj.centro)); });
D(Mi).forEach(function (gj) { var hj = Qi[gj.trecho]; if (hj) Wi[Zi(_i(hj, gj))] = 1; });
D(Li).forEach(function (gj) { var hj = Qi[gj.trecho]; if (hj) { Vi[Zi(_i(hj, gj))] = 1; if (!Ui[hj.id]) { Ui[hj.id] = 1; Xi.push(hj); } } });
while (Xi.length) { var cj = Xi.shift(); Ri.forEach(function (gj) { if (!Ui[gj.id] && gj.sistema === cj.sistema && (bj(gj, $i(cj, 1)) || bj(gj, $i(cj, 2)) || bj(cj, $i(gj, 1)) || bj(cj, $i(gj, 2)))) { Ui[gj.id] = 1; Xi.push(gj); } }); }
function dj(gj, hj) { return !!Wi[hj] && !Vi[hj] && !Ri.some(function (ij) { return ij !== gj && Ui[ij.id] && bj(ij, hj); }); }
function ej(gj) { return Ti[gj.id].some(function (hj) { return Ri.some(function (ij) { return Ui[ij.id] && ($i(ij, 1) === Zi(hj) || $i(ij, 2) === Zi(hj)); }); }); }
function fj(gj) {
if (!Ui[gj.id] || ej(gj)) return;
var hj = $i(gj, 1), ij = $i(gj, 2), jj = dj(gj, hj) ? ij : (dj(gj, ij) ? hj : null);
if (jj != null) { delete Ui[gj.id]; Wi[jj] = 1; Yi = true; }
}
while (Yi) { Yi = false; Ri.forEach(fj); }
return Ui;
}
function wc(Ji, Ki) {
var Li = Ji.modelo && Ji.modelo.estado, Mi = db(Li, Ki), Ni = g().K.tolPiso_m, Oi = [];
var Pi = { agua_fria: 1, agua_quente: 1, esgoto: 1, ventilacao: 1, pluvial: 1 };
var Qi = D(Ji.ambientes), Ri = null, Si = {}, Ti = {}, Ui = uc(Ji);
try { Ri = tb(Ji, Ki); } catch (dj) { Ri = null; }
var Vi = D(Ri && Ri.ambientes).filter(function (dj) { return D(dj.pts).length >= 3; });
Mi.forEach(function (dj, ej) { [1, -1].forEach(function (fj) { Si[ej + "|" + fj] = qc(Vi, Qi, dj, fj); }); });
D(Li && Li.familias).forEach(function (dj) { Ti[dj.id] = dj; });
function Wi(dj) { return Vi.length ? Ui(dj.famInst) : null; }
function Xi(dj) { var ej = Ti[dj.famInst]; return !!ej && tc.test(E(ej.famId)); }
var Yi = b.limpeza.tolLadoParede;
function Zi(dj, ej) {
var fj = dj.esp / 2 + b.faixaParede, gj = {}, hj = {
loc: function (ij) { var jj = ij.x - dj.c[0], kj = ij.z - dj.c[1]; return { s: jj * dj.u[0] + kj * dj.u[1], d: jj * dj.n[0] + kj * dj.n[1] }; },
dentro: function (ij) { var jj = hj.loc(ij); return Math.abs(jj.d) <= fj && Math.abs(jj.s) <= dj.L / 2 + Ni && ij.y >= Ki.cota - b.cortePiso && ij.y <= Math.min(Ki.topo, dj.y1 + b.corteTopo); },
noTrecho: function (ij, jj, kj) { var lj = Si[ej + "|" + ij], mj = lj[jj]; return lj.length === 1 || (kj >= mj.a - 1e-6 && kj < mj.b + (mj.b >= dj.L / 2 - 1e-6 ? Ni : 0) - 1e-9) || (jj === 0 && kj < mj.a); },
trechoDaPeca: function (ij) {
var jj = ij.alvo + "|" + ij.trecho; if (Object.prototype.hasOwnProperty.call(gj, jj)) return gj[jj];
var kj = Wi(ij), lj = hj.loc(ij).s, mj = null, nj = b.ladoParede.donoM;
if (kj != null) [1, -1].forEach(function (oj) { Si[ej + "|" + oj].forEach(function (pj, qj) { var rj = Math.max(0, pj.a - lj, lj - pj.b); if (pj.id === kj && rj < nj) { nj = rj; mj = oj + "|" + qj; } }); });
return (gj[jj] = mj);
},
doTrecho: function (ij, jj, kj) { var lj = hj.loc(ij), mj = hj.trechoDaPeca(ij); return mj ? mj === jj + "|" + kj : lj.d * jj >= -Yi && hj.noTrecho(jj, kj, lj.s); }
};
return hj;
}
var _i = Mi.map(Zi);
var $i = {}, aj = D((Ji.redeTotal || Ji.rede).ligacoes).filter(function (dj) { return dj.tipo === "aparelho" && !Xi(dj); });
if (Vi.length) Mi.forEach(function (dj, ej) {
var fj = null;
[1, -1].forEach(function (gj) { Si[ej + "|" + gj].forEach(function (hj, ij) {
if (hj.id != null) return;
fj = fj || aj.filter(_i[ej].dentro);
if (!fj.some(function (jj) { return _i[ej].doTrecho(jj, gj, ij) && Jb(Ti[jj.famInst]) !== "torneira_jardim"; })) $i[ej + "|" + gj + "|" + ij] = 1;
}); });
});
var bj = rc(Mi, Si, $i);
Mi.forEach(function (dj, ej) {
var fj = _i[ej].loc, gj = _i[ej].dentro;
var hj = D(Ji.rede.trechos).filter(function (mj) { return Pi[mj.sistema] && gj(mj.p1) && gj(mj.p2); });
var ij = D(Ji.rede.ligacoes).filter(function (mj) { return mj.tipo !== "peca" && !Xi(mj) && gj(mj); });
var jj = hj, kj = ij, lj = D(Ji.rede.acessorios).filter(function (mj) { return mj.centro && gj(mj.centro); });
if (!jj.length || kj.filter(function (mj) { return mj.tipo === "aparelho"; }).length < b.corteMinPontos) return;
[1, -1].forEach(function (mj) { Si[ej + "|" + mj].forEach(function (nj, oj) {
if ($i[ej + "|" + mj + "|" + oj]) return;
var pj = function (Hj) { return _i[ej].noTrecho(mj, oj, Hj); };
var qj = [], rj = kj.filter(function (Hj) { return _i[ej].doTrecho(Hj, mj, oj); });
if (rj.filter(function (Hj) { return Hj.tipo === "aparelho"; }).length < b.corteMinPontos) return;
var sj = vc(jj, lj, rj, kj.filter(function (Hj) { return rj.indexOf(Hj) < 0; }), fj, dj.esp / 2 + b.ladoParede.embutidoM), tj = {};
jj.forEach(function (Hj) {
if (!sj[Hj.id] && fj({ x: (Hj.p1.x + Hj.p2.x) / 2, z: (Hj.p1.z + Hj.p2.z) / 2 }).d * mj < -Yi) return;
var Ij = Si[ej + "|" + mj].length === 1 ? Hj : sc(Hj, function (Jj) { return fj(Jj).s; }, nj.a, nj.b); if (Ij) qj.push(Ij);
});
if (!qj.length) return;
var uj = [-dj.n[0] * mj, -dj.n[1] * mj], vj = [-uj[1], uj[0]], wj = vj[0] * dj.u[0] + vj[1] * dj.u[1] < 0;
var xj = nj.nome;
qj.forEach(function (Hj) { tj[Hj.id] = 1; });
var yj = lj.filter(function (Hj) { return pj(fj(Hj.centro).s) && ((Hj.trecho == null && Hj.novoId == null) || tj[Hj.trecho] || tj[Hj.novoId]); }), zj = [];
rj.forEach(function (Hj) { zj.push(fj(Hj).s); }); yj.forEach(function (Hj) { zj.push(fj(Hj.centro).s); }); qj.forEach(function (Hj) { zj.push(fj(Hj.p1).s, fj(Hj.p2).s); });
var Aj = Math.max(-dj.L / 2, Math.min(nj.a, Math.min.apply(null, zj)), Math.min.apply(null, zj) - b.corteMargemFaixa), Bj = Math.min(dj.L / 2, Math.max(nj.b, Math.max.apply(null, zj)), Math.max.apply(null, zj) + b.corteMargemFaixa);
if (Bj - Aj < b.corteFaixaMin) { var Cj = (Aj + Bj) / 2; Aj = Cj - b.corteFaixaMin / 2; Bj = Cj + b.corteFaixaMin / 2; if (Aj < -dj.L / 2) { Bj += -dj.L / 2 - Aj; Aj = -dj.L / 2; } if (Bj > dj.L / 2) { Aj -= Bj - dj.L / 2; Bj = dj.L / 2; } Aj = Math.max(Aj, -dj.L / 2); }
var Dj = {}; for (var Ej in dj) if (Object.prototype.hasOwnProperty.call(dj, Ej)) Dj[Ej] = dj[Ej]; Dj.L = Bj - Aj;
var Fj = (Aj + Bj) / 2, Gj = function (Hj) { var Ij = fj(Hj); return { s: Ij.s - Fj, d: Ij.d }; };
Oi.push({ w: Dj, trs: qj, pts: rj, inv: wj, lado: mj, jp: oj, nome: xj, comodo: nj.id, letra: bj[ej + "|" + mj + "|" + oj], loc: Gj, faixa: [Aj, Bj], parede: dj,
acess: yj });
}); });
});
var cj = {};
return Oi.filter(function (dj) { var ej = Xb(dj); if (cj[ej]) return false; cj[ej] = 1; return true; });
}
function xc(Ji, Ki, Li) {
var Mi = Ki.pv, Ni = b.elev, Oi = Math.min(Ki.w.y1, Mi.topo), Pi = Mi.cota - b.cortePiso, Qi = Mi.cota, Ri = Mi.cota;
function Si(Ti) { if (isFinite(Ti) && Ti <= Oi + 0.01 && Ti >= Pi - 0.01) { Qi = Math.max(Qi, Ti); Ri = Math.min(Ri, Ti); } }
D(Ki.pts).forEach(function (Ti) { Si(Ti.y); }); D(Ki.acess).forEach(function (Ti) { Si(Ti.centro.y); });
D(Ki.trs).forEach(function (Ti) { var Ui = Math.abs(Ti.p1.y - Ti.p2.y), Vi = Math.sqrt(Math.pow(Ti.p1.x - Ti.p2.x, 2) + Math.pow(Ti.p1.z - Ti.p2.z, 2)); if (Vi >= Ui) { Si(Ti.p1.y); Si(Ti.p2.y); } });
D(Li).forEach(function (Ti) { Si(Ti[0][1]); Si(Ti[1][1]); });
return { topo: Math.min(Oi, Math.max(Qi + Ni.sobraTopoM, Mi.cota + Ni.alturaMinM)), fundo: Math.max(Pi, Ri - Ni.sobraFundoM), teto: Oi };
}
function yc(Ji, Ki, Li, Mi, Ni, Oi) {
var Pi = b.elev, Qi = D(Ki.trs), Ri = [], Si = [];
function Ti(Wi) {
return Qi.filter(function (Xi) {
var Yi = Xi.p2.x - Xi.p1.x, Zi = Xi.p2.y - Xi.p1.y, _i = Xi.p2.z - Xi.p1.z, $i = Yi * Yi + Zi * Zi + _i * _i, aj = $i ? Math.max(0, Math.min(1, ((Wi.x - Xi.p1.x) * Yi + (Wi.y - Xi.p1.y) * Zi + (Wi.z - Xi.p1.z) * _i) / $i)) : 0;
return Math.sqrt(Math.pow(Wi.x - Xi.p1.x - Yi * aj, 2) + Math.pow(Wi.y - Xi.p1.y - Zi * aj, 2) + Math.pow(Wi.z - Xi.p1.z - _i * aj, 2)) <= Pi.tolCx;
});
}
function Ui(Wi) { return Wi.y > Oi + 0.01 || Wi.y < Ni - 0.01; }
function Vi(Wi, Xi) { return Wi.y > Oi + 0.01 && Xi.some(function (Yi) { return Math.abs(Yi.p1.y - Yi.p2.y) < Pi.tolCx && (Math.abs(Li(Yi.p1) - Li(Yi.p2)) > Pi.pernaMin); }); }
D(Ji.rede.conexoes).forEach(function (Wi) {
var Xi = Ti(Wi); if (!Xi.length || (Ui(Wi) && !Vi(Wi, Xi))) return;
var Yi = [Li(Wi), Mi(Math.min(Wi.y, Oi))], Zi = [], _i = false;
Xi.forEach(function (aj) {
var bj = +(((Ji.ix[aj.sistema] || {})[aj.id] || {}).dn || aj.dn) || 0;
[aj.p1, aj.p2].forEach(function (cj) {
var dj = [Li(cj), Mi(Math.max(Ni, Math.min(cj.y, Oi)))], ej = dj[0] - Yi[0], fj = dj[1] - Yi[1], gj = Math.sqrt(ej * ej + fj * fj);
if (gj <= Pi.pernaMin) { if (Tf(cj, Wi) > Pi.tolCx) _i = true; return; }
if (gj < b.simbCx.dist) return;
var hj = [ej / gj, fj / gj, bj];
if (!Zi.some(function (ij) { return ij[0] * hj[0] + ij[1] * hj[1] > Pi.mesmaPerna; })) Zi.push(hj);
});
});
if (!Zi.length && !_i) return;
Si.push(Yi);
var $i = b.simbCx.dist;
Ri.push({ tipo: "conexao", cx: E(Wi.tipo), x: Yi[0], y: Yi[1], r: $i, pernas: Zi, fundo: _i, camada: "HID-SIMBOLO", box: [Yi[0] - $i, Yi[1] - $i, Yi[0] + $i, Yi[1] + $i], id: Wi.id });
});
D(Ji.rede.pecas).forEach(function (Wi) {
if (!/sifonada|ralo|terminal|gordura|inspecao/.test(E(Wi.peca)) || Ui(Wi) || !Ti(Wi).length) return;
var Xi = [Li(Wi), Mi(Wi.y)], Yi = Pi.rPeca;
Ri.push({ tipo: "pecaElev", peca: E(Wi.peca), x: Xi[0], y: Xi[1], r: Yi, camada: "HID-SIMBOLO", box: [Xi[0] - Yi, Xi[1] - Yi, Xi[0] + Yi, Xi[1] + Yi], id: Wi.id });
});
return Ri;
}
function zc(Ji, Ki, Li, Mi) {
var Ni = Ki.pernas.slice().sort(function (Pi, Qi) { return Pi[2] - Qi[2]; }), Oi = Ki.cx;
if (Ki.fundo) Ji.circ(Li, Mi, b.elev.rFundo, "HID-SIMBOLO");
if (!Ni.length) return;
if (/^luva|uniao|luva_correr/.test(Oi) && Ni.length === 1) { ba(Ji, "", Li, Mi, Ni, "#000"); return; }
ba(Ji, Oi, Li, Mi, Ni, "#000");
if (/^(te|juncao)_reducao/.test(Oi) && Ni.length > 1 && Ni[0][2] < Ni[Ni.length - 1][2]) ba(Ji, "reducao", Li + Ni[0][0] * b.simbCx.dist, Mi + Ni[0][1] * b.simbCx.dist, [Ni[0]], "#000");
}
function Ac(Ji, Ki, Li) {
var Mi = g(), Ni = Mi.K, Oi = Ki.w, Pi = Ki.pv, Qi = [], Ri = [], Si = [], Ti = [], Ui = [], Vi = [], Wi = [];
if (Ki.louca) {
try {
var Xi = [Oi.n[0] * Ki.lado, 0, Oi.n[1] * Ki.lado];
Wi = wa(Ji.modelo.estado, Ji.modelo.avaliarFam, Xi, function (sj) { var tj = Ki.loc(sj); return Lb.test(E(sj.famId)) && tj.d * Ki.lado >= -Oi.esp / 2 - 0.05 && tj.d * Ki.lado <= 1.2 && Math.abs(tj.s) <= Oi.L / 2 + (Ki.recorteChamada ? 0 : 0.3) && sj.y >= Pi.cota - 0.7 && sj.y < Pi.topo; });
} catch (sj) { Ji.avisos.push("Vista " + Ki.nome + ": louças em meio-tom falharam (" + (sj && sj.message) + ")."); }
}
var Yi = xc(Ji, Ki, Wi), Zi = Yi.topo, _i = Yi.fundo;
var $i = D(Ki.acess).filter(function (sj) { return sj.centro.y <= Zi + 0.01; }), aj = D(Ki.pts).filter(function (sj) { return sj.y <= Zi + 0.01; });
function bj(sj) { var tj = Ki.loc(sj), uj = tj.s + Oi.L / 2; return (Ki.inv ? Oi.L - uj : uj) * Li; }
function cj(sj) { return (Zi - sj) * Li; }
if (Zi < Yi.teto - 1e-6) {
var dj = Oi.L * Li / 2, ej = b.elev.quebra, fj = cj(Zi);
[[0, fj, dj - ej, fj], [dj - ej, fj, dj - ej / 3, fj - ej], [dj - ej / 3, fj - ej, dj + ej / 3, fj + ej], [dj + ej / 3, fj + ej, dj + ej, fj], [dj + ej, fj, Oi.L * Li, fj]].forEach(function (sj) {
Qi.push({ x1: sj[0], y1: sj[1], x2: sj[2], y2: sj[3], camada: "HID-CONTEXTO", tipo: "parede", trecho: "parede" });
});
} else Qi.push({ x1: 0, y1: cj(Zi), x2: Oi.L * Li, y2: cj(Zi), camada: "HID-CONTEXTO", tipo: "parede", trecho: "parede" });
Qi.push({ x1: 0, y1: cj(Zi), x2: 0, y2: cj(Pi.cota), camada: "HID-CONTEXTO", tipo: "parede", trecho: "parede" });
Qi.push({ x1: Oi.L * Li, y1: cj(Zi), x2: Oi.L * Li, y2: cj(Pi.cota), camada: "HID-CONTEXTO", tipo: "parede", trecho: "parede" });
Qi.push({ x1: -Ni.margem, y1: cj(Pi.cota), x2: Oi.L * Li + Ni.margem, y2: cj(Pi.cota), camada: "HID-TITULO", tipo: "piso", trecho: "piso" });
Wi.forEach(function (sj) {
var tj = [bj({ x: sj[0][0], z: sj[0][2] }), cj(sj[0][1])], uj = [bj({ x: sj[1][0], z: sj[1][2] }), cj(sj[1][1])];
if (Math.min(tj[0], uj[0]) < -1 || Math.max(tj[0], uj[0]) > Oi.L * Li + 1 || Math.min(tj[1], uj[1]) < -1) return;
Qi.push({ x1: tj[0], y1: tj[1], x2: uj[0], y2: uj[1], camada: "HID-LOUCA", tipo: "louca", trecho: "louca" });
});
var gj = [], hj = [], ij = [];
if (Ki.cotaV) {
var jj = {}, kj = {}, lj = Oi.L * Li / 2;
var mj = function (sj, tj, uj) { (tj < lj ? jj : kj)[Math.round((uj - Pi.cota) * 100)] = uj; void sj; };
aj.forEach(function (sj) { if (sj.tipo === "aparelho") mj(0, bj(sj), sj.y); }); $i.forEach(function (sj) { mj(0, bj(sj.centro), sj.centro.y); });
var nj = function (sj, tj) { Object.keys(sj).map(Number).sort(function (uj, vj) { return uj - vj; }).forEach(function (uj) { tj.push(cj(sj[uj])); gj.push(cj(sj[uj])); }); };
nj(jj, hj); nj(kj, ij);
if (hj.length) Ti.push([-Ki.cotaV, Math.min.apply(null, hj), -Ki.cotaV, cj(Pi.cota)]);
if (ij.length) Ti.push([Oi.L * Li + Ki.cotaV, Math.min.apply(null, ij), Oi.L * Li + Ki.cotaV, cj(Pi.cota)]);
}
Ki.trs.forEach(function (sj) {
var tj = function (Bj) { return cj(Math.max(_i, Math.min(Bj, Zi))); }, uj = [bj(sj.p1), tj(sj.p1.y)], vj = [bj(sj.p2), tj(sj.p2.y)], wj = Ec(sj.sistema), xj = (Ji.ix[sj.sistema] || {})[sj.id];
if (Math.abs(uj[0] - vj[0]) < 0.05 && Math.abs(uj[1] - vj[1]) < 0.05 && (Math.max(sj.p1.y, sj.p2.y) > Zi || Math.min(sj.p1.y, sj.p2.y) < _i)) return;
Qi.push({ x1: uj[0], y1: uj[1], x2: vj[0], y2: vj[1], camada: "HID-" + wj + "-TUBO", tipo: "tubo", trecho: sj.id, fino: true }); Ti.push([uj[0], uj[1], vj[0], vj[1]]);
var yj = Math.sqrt((vj[0] - uj[0]) * (vj[0] - uj[0]) + (vj[1] - uj[1]) * (vj[1] - uj[1]));
if (yj < Ni.margem) return;
var zj = xj && xj.dn != null ? xj.dn : sj.dn, Aj = t();
void Aj; void zj;
Ui.push({ s: q(sj, xj, true), h: b.hRotPlanta, tipo: "dn", camada: "HID-TEXTO", trecho: sj.id,
anchors: Ni.ancoras.map(function (Bj) { return [uj[0] + (vj[0] - uj[0]) * Bj, uj[1] + (vj[1] - uj[1]) * Bj]; }), prio: 3, comprimento: yj });
});
var oj = {};
aj.forEach(function (sj) {
if (oj[sj.alvo]) return; oj[sj.alvo] = 1;
var tj = [bj(sj), cj(sj.y)], uj = sj.y - Pi.cota, vj = sj.tipo === "aparelho" ? Ji.nomeAp(sj.famInst) : null;
Ri.push({ tipo: sj.tipo === "aparelho" ? "ponto" : "joelho", x: tj[0], y: tj[1], r: Ni.rPonto, camada: "HID-SIMBOLO", box: [tj[0] - Ni.rPonto, tj[1] - Ni.rPonto, tj[0] + Ni.rPonto, tj[1] + Ni.rPonto], id: sj.alvo });
var wj = sj.tipo === "aparelho" ? Ki.trs.filter(function (yj) { return yj.id === sj.trecho; })[0] : null, xj = wj ? q(wj, (Ji.ix[wj.sistema] || {})[wj.id], false) : "";
if (sj.tipo === "aparelho") { Ui.push({ s: (vj ? vj + "  " : "") + (xj ? xj + "  " : "") + (uj >= 0 ? "+" : "") + J(uj, 2), h: b.hRotPlanta, tipo: "aparelho", camada: "HID-TEXTO", trecho: sj.trecho, anchors: [tj], prio: 0 }); Vi.push(tj[0]); }
});
$i.forEach(function (sj) {
var tj = [bj(sj.centro), cj(sj.centro.y)], uj = Ni.regC / 2;
Ri.push({ tipo: "registro", ac: sj.acessorio, x: tj[0], y: tj[1], r: uj, camada: "HID-SIMBOLO", box: [tj[0] - uj, tj[1] - uj * 2.6, tj[0] + uj, tj[1] + uj], id: sj.id });
var vj = sj.centro.y - Pi.cota;
Ui.push({ s: E(({ registro_gaveta: "RG", registro_esfera: "RE", registro_pressao: "RP", valvula_retencao: "VR" })[sj.acessorio] || "RG") + "  " + (vj >= 0 ? "+" : "") + J(vj, 2), h: b.hRotPlanta, tipo: "registro", camada: "HID-TEXTO", trecho: sj.id, anchors: [tj], prio: 1 });
});
yc(Ji, Ki, bj, cj, _i, Zi).forEach(function (sj) { Ri.push(sj); });
Ti.push([-Ni.margem, cj(Pi.cota), Oi.L * Li + Ni.margem, cj(Pi.cota)]);
var pj = [];
Mi.afastar(Ui, Ri, Qi, Si, Ti, pj, { x0: hj.length ? -Ki.cotaV : -1e9, x1: ij.length ? Oi.L * Li + Ki.cotaV - b.hRotPlanta * 0.75 : 1e9, y0: -1e9, y1: 1e9 });
Vi.sort(function (sj, tj) { return sj - tj; });
var qj = Vi.filter(function (sj) { return sj > 0.05 && sj < Oi.L * Li - 0.05; });
var rj = [0].concat(qj.filter(function (sj, tj) { return tj === 0 || sj - qj[tj - 1] > Ni.margem / 2; })).concat([Oi.L * Li]);
return { linhas: Qi, simbolos: Ri, textos: Si, avisos: pj, cotaXs: rj, cotaYs: gj, cotaYsE: hj, cotaYsD: ij, yPiso: cj(Pi.cota), yFundo: cj(_i), yTopo: cj(Zi), w: Oi.L * Li, trechos: Ki.trs.map(function (sj) { return sj.id; }) };
}
var Bc = /^(hid|ra)-caixa-dagua$|^hid-reservatorio/;
function Cc(Ji) { var Ki = E(Ji.tipoNome); return /\s/.test(Ki) ? Ki : ""; }
function Dc(Ji) {
var Ki = Ji && Ji.estado, Li = Ji && Ji.avaliarFam, Mi = [];
D(Ki && Ki.familias).forEach(function (Ni) {
if (!Bc.test(E(Ni.famId))) return;
var Oi = null; try { Oi = typeof Li === "function" ? Li(Ni.famId, Ni.tipoId, Ni.inst || {}) : null; } catch (Ri) { Oi = null; }
var Pi = (Oi && Oi.valores) || {}, Qi = function (Ri) { return typeof Ri === "number" && isFinite(Ri) && Ri > 0 ? Ri : null; };
Mi.push({ id: E(Ni.id), x: Ni.x, y: Ni.y, z: Ni.z, tipo: Cc(Ni), nomeInst: E((Ni.inst && (Ni.inst.Nome || Ni.inst.nome)) || ""),
volume: Qi(Pi.Volume_L) || Qi(Pi.Capacidade_L), diametro: Qi(Pi.Diametro_corpo) || Qi(Pi.Diametro), altura: Qi(Pi.Altura), valores: Pi });
});
Mi.sort(function (Ni, Oi) { return (Ni.x - Oi.x) || (Ni.z - Oi.z); });
Mi.forEach(function (Ni, Oi) { Ni.nome = Ni.nomeInst || ("CX-" + (Oi + 1)); });
return Mi;
}
function Ec(Ji) { return O[Ji] || "AF"; }
function Fc(Ji, Ki, Li, Mi, Ni, Oi, Pi) {
var Qi = Oi * b.notaLinha + b.notaEntre, Ri = Ki.slice().sort(function (Ti, Ui) { return Ti.p[1] - Ui.p[1]; }), Si = Mi;
Ri.forEach(function (Ti) {
var Ui = Math.max(Si, Math.min(Ti.p[1] + Oi * 0.35, Ni));
Ji.linha(Ti.p[0], Ti.p[1], Li - 1, Ui - Oi * 0.35, "HID-COTA");
Ji.ponto(Ti.p[0], Ti.p[1], g().K.rTe * 0.7, "#000");
var Vi = Pi && Pi - Li > 10 ? f().quebrar(Ti.t, Oi, Pi - Li) : [Ti.t];
Vi.forEach(function (Wi, Xi) { Ji.texto(Li, Ui + Xi * Oi * b.notaLinha, Wi, Oi, { cor: Ti.cor }); });
Si = Ui + Qi + (Vi.length - 1) * Oi * b.notaLinha;
});
return Si;
}
function Gc(Ji) {
var Ki = D(Ji.modelo && Ji.modelo.estado && Ji.modelo.estado.instalacoes && Ji.modelo.estado.instalacoes.pecas).filter(function (Li) { return Li && Li.peca === "caixa_inspecao" && Li.tipoCaixa !== "tigre"; });
if (!Ki.length || Ki.some(function (Li) { return Li.tipoCaixa === "pvc300"; })) return [];
return Ki;
}
function Hc(Ji, Ki, Li, Mi, Ni, Oi, Pi) {
var Qi = Ji.E.T.minimo, Ri = g().K, Si = Mi + Qi;
Ji.texto(Li, Si, "CAIXAS DO PROJETO (alvenaria de tijolo maciço, executadas na obra - sem produto de catálogo)", Qi, {}); Si += Qi * (1 + Ri.caixaAlt * b.notaLinha);
Pi.slice().sort(function (Ti, Ui) { return E(Ti.nome).localeCompare(E(Ui.nome)); }).forEach(function (Ti) {
var Ui = F(Ti.dn, 600) / 1000, Vi = F(Ti.prof, null);
var Wi = E(Ti.nome || Ti.id) + " - " + J(Ui, 2) + " x " + J(Ui, 2) + " m (interno), tampa de " + (Ti.tampa === "ferro" ? "ferro fundido" : "concreto") + (Vi != null ? ", profundidade " + J(Vi, 2) + " m" : "");
Ki.AP.quebrar(Wi, Qi, Ni).forEach(function (Xi) { if (Si + Qi <= Oi) Ji.texto(Li, Si + Qi, Xi, Qi, {}); Si += Qi * b.notaLinha; });
});
}
function Ic(Ji, Ki, Li, Mi, Ni, Oi, Pi) {
var Qi = o(), Ri = Ji.E.T.minimo, Si = g().K;
var Ti = vd(Oi, Ki);
if (!Ti.length) { Ji.texto(Li, Mi + Ri, Qi ? "Sem produto de catálogo desta família: dimensão a definir pelo RT." : "Catálogo não carregado: dimensão a definir pelo RT.", Ri, { cor: b.vermelho }); return; }
Ji.texto(Li, Mi + Ri, "CATÁLOGO (mm; LETRAS da ficha do fabricante - a conferir)", Ri, { peso: 0.16 });
var Ui = Mi + Ri * (1 + Si.caixaAlt * b.notaLinha);
Ti.forEach(function (Vi) {
var Wi = Vi.dim || {}, Xi = Object.keys(Wi).map(function (_i) { return _i + "=" + Wi[_i]; }).join(" "), Yi = Vi.fonte || {};
var Zi = D(Vi.dados && Vi.dados.ean).concat(Vi.ean ? [Vi.ean] : []).map(E).filter(Boolean)[0];
Ki.AP.quebrar(E(Vi.codigo) + " - " + E(Vi.descricao) + (Zi ? " | EAN " + Zi : "") + (Xi ? " | " + Xi : "") + " | " + E(Vi.fabricante) + ", p. " + E(Yi.pagina), Ri, Ni).forEach(function (_i) {
if (Ui + Ri <= Pi) Ji.texto(Li, Ui + Ri, _i, Ri, {});
Ui += Ri * b.notaLinha;
});
Ui += b.notaEntre;
});
}
function Jc(Ji) { var Ki = y(), Li = null; if (Ki && Ki.alturas) D(Ki.alturas.dados).forEach(function (Mi) { if (Mi[0] === Ji) Li = Mi[3] / 100; }); return Li; }
function Kc(Ji, Ki) {
var Li = y(), Mi = [], Ni = Jc("VD"), Oi = Jc("RG"), Pi = Jc("BS"), Qi = Math.max(Ni || 0, Oi || 0) + 0.4;
var Ri = Math.min(Ki.w / 1.4, Ki.h / (Qi + 0.5)), Si = Ki.x + Ki.w * 0.15, Ti = Ki.y + Qi * Ri;
function Ui(Zi) { return Ti - Zi * Ri; }
Ji.ret(Si, Ui(Qi), Ki.w * 0.75, Qi * Ri, "HID-CONTEXTO");
Ji.linha(Ki.x, Ti, Ki.x + Ki.w, Ti, "HID-TITULO");
Ji.linha(Ki.x, Ti + 0.3 * Ri, Ki.x + Ki.w, Ti + 0.3 * Ri, "HID-EIXO");
var Vi = Si + Ki.w * 0.35, Wi = Vi;
Ji.poli([[Vi - 0.18 * Ri, Ti], [Vi - 0.2 * Ri, Ui(0.4)], [Vi + 0.25 * Ri, Ui(0.4)], [Vi + 0.22 * Ri, Ti]], "HID-SIMBOLO", true);
if (!Li || Ni == null || Oi == null) { Ji.texto(Ki.x, Ki.y + Ji.E.T.nota, "Alturas do kit não carregadas (js/hidkitdados.js): não verificado.", Ji.E.T.minimo, { cor: b.vermelho }); return Mi; }
Ji.linha(Wi, Ui(Qi), Wi, Ui(Oi), "HID-AF-TUBO"); Ji.linha(Wi, Ui(Oi), Wi, Ui(Ni), "HID-AF-TUBO");
var Xi = g().K.regC / 2; Ji.linha(Wi - Xi, Ui(Oi) - Xi, Wi + Xi, Ui(Oi) + Xi, "HID-SIMBOLO"); Ji.linha(Wi - Xi, Ui(Oi) + Xi, Wi + Xi, Ui(Oi) - Xi, "HID-SIMBOLO");
Ji.ret(Wi - 1.6, Ui(Ni) - 1.2, 3.2, 2.4, "HID-SIMBOLO");
Ji.linha(Wi, Ui(Ni), Wi, Ui(Pi != null ? Pi : 0.35), "HID-AF-TUBO");
Ji.linha(Vi, Ti, Vi, Ti + 0.22 * Ri, "HID-ES-TUBO"); Ji.linha(Vi, Ti + 0.22 * Ri, Ki.x + Ki.w, Ti + 0.22 * Ri + 0.01 * Ri, "HID-ES-TUBO");
Mi.push({ p: [Wi, Ui(Oi)], t: "RG  +" + J(Oi, 2) + " (registro de gaveta)" });
Mi.push({ p: [Wi, Ui(Ni)], t: "VD  +" + J(Ni, 2) + " (válvula de descarga)" });
if (Pi != null) Mi.push({ p: [Wi, Ui(Pi)], t: "BS  +" + J(Pi, 2) + " (ligação da bacia)" });
Mi.push({ p: [Wi, Ui(Qi) + Ri * 0.1], t: "RAMAL EXCLUSIVO DA VÁLVULA" });
Mi.push({ p: [Ki.x + Ki.w * 0.9, Ti + 0.22 * Ri], t: "ESGOTO DA BACIA (DN na planta)" });
var Yi = Li.alturas.fonte || {};
Mi.fonte = "Alturas: " + E(Yi.doc).split(",")[0] + ", p. " + E(Yi.pagina) + " (" + E(Yi.tipo) + ") - conferir com o metal escolhido.";
return Mi;
}
function Lc(Ji, Ki, Li) {
var Mi = D(Li && Li.sistemas && Li.sistemas.pluvial && Li.sistemas.pluvial.calhas).filter(function (dj) { return dj && dj.bocal; }), Ni = [];
var Oi = Mi.slice().sort(function (dj, ej) { return (ej.vazao_l_min || 0) - (dj.vazao_l_min || 0); })[0] || {};
var Pi = Oi.ladrao || {}, Qi = Oi.bocal || {}, Ri = Oi.alturaUtil_mm || 120, Si = 300;
var Ti = Mi.reduce(function (dj, ej) { return Math.max(dj, ej.bocal && ej.bocal.dn || 0); }, 0), Ui = Mi.reduce(function (dj, ej) { return Math.max(dj, ej.ladrao && ej.ladrao.largura_mm || 0); }, 0);
var Vi = Ki.y + Ki.h * 0.80, Wi = Ki.x + Ki.w * 0.06, Xi = Ki.x + Ki.w * 0.62, Yi = Ki.w * 0.16, Zi = Ki.h * 0.66, _i = Ki.h * 0.24, $i = _i / Ri;
Ji.ret(Xi, Vi - Zi, Yi, Zi + Ki.h * 0.06, "HID-CONTEXTO");
Ji.linha(Wi, Vi - _i - Ki.h * 0.1, Wi + Ki.w * 0.16, Vi - _i, "HID-CONTEXTO");
Ji.poli([[Wi + Ki.w * 0.16, Vi - _i], [Wi + Ki.w * 0.16, Vi], [Xi, Vi], [Xi, Vi - _i]], "HID-SIMBOLO", false);
Ji.linha(Wi + Ki.w * 0.16 - 1.2, Vi - _i - 1.2, Wi + Ki.w * 0.16 - 1.2, Vi + 1.2, "HID-EIXO");
Ji.linha(Wi + Ki.w * 0.16 - 1.2, Vi + 1.2, Xi - 1.2, Vi + 1.2, "HID-EIXO");
Ji.linha(Xi - 1.2, Vi + 1.2, Xi - 1.2, Vi - Zi * 0.82, "HID-EIXO");
Ji.ret(Xi - 1.6, Vi - Zi, Yi + 3.2, 1.8, "HID-SIMBOLO");
var aj = Vi - (Pi.soleira_mm || 90) * $i, bj = (Pi.altura_mm || 40) * $i;
Ji.ret(Xi, aj - bj, Yi, bj, "HID-ES-TUBO");
Ji.linha(Wi + Ki.w * 0.16, Vi - 2 / 3 * Ri * $i, Xi, Vi - 2 / 3 * Ri * $i, "HID-EIXO");
var cj = Wi + Ki.w * 0.16 + (Xi - Wi - Ki.w * 0.16) * 0.45;
Ji.poli([[cj - 3.5, Vi], [cj + 3.5, Vi], [cj + 1.8, Vi + Ki.h * 0.08], [cj - 1.8, Vi + Ki.h * 0.08]], "HID-SIMBOLO", true);
Ji.linha(cj, Vi + Ki.h * 0.08, cj, Vi + Ki.h * 0.16, "HID-AP-TUBO");
Ji.linha(Wi + Ki.w * 0.16 + (cj - Wi - Ki.w * 0.16) * 0.25, Vi + 3, Wi + Ki.w * 0.16 + (cj - Wi - Ki.w * 0.16) * 0.25 + 4, Vi + 3, "HID-COTA");
Ni.push({ p: [Xi + Yi * 0.5, Vi - Zi], t: "CONTRARRUFO / CAPA DA PLATIBANDA" });
Ni.push({ p: [Xi - 1.2, Vi - Zi * 0.5], t: "MANTA DE IMPERMEABILIZAÇÃO (sobe até o contrarrufo)" });
Ni.push({ p: [Xi + Yi * 0.5, aj - bj / 2], t: "LADRÃO " + (Ui || "—") + " x " + (Pi.altura_mm || "—") + " mm, soleira " + (Pi.soleira_mm || "—") + " mm" });
Ni.push({ p: [Wi + Ki.w * 0.3, Vi - 2 / 3 * Ri * $i], t: "LÂMINA DE PROJETO ≤ 2/3 DA ALTURA ÚTIL" });
Ni.push({ p: [Wi + Ki.w * 0.2, Vi], t: "CALHA 300 x " + Ri + " mm, i = 0,5 % (chapa metálica)" });
Ni.push({ p: [cj, Vi + Ki.h * 0.06], t: "BOCAL / FUNIL DN " + (Ti || "—") + " (Francis / orifício)" });
Ni.push({ p: [Wi + Ki.w * 0.16 + 2, Vi + 3], t: "EMENDA: SOBREPOSIÇÃO 20 mm + SELANTE" });
Ni.fonte = "Corte esquemático, sem escala. Calha de chapa metálica (n = 0,011) embutida atrás da platibanda; bocal pela fórmula de Francis e pelo orifício (o maior DN); ladrão como orifício com o bocal obstruído, abaixo do topo da impermeabilização. Valores por telhado no memorial de cálculo (verificações da calha).";
return Ni;
}
var Mc = { agua: "#d7ebf8", aguaLinha: "#5b9bd5", parede: "#d9d9d9", concreto: "#eeeeee", tijolo: "#e8d5c4", passo: 1.0, terraPasso: 2.2 };
function Nc(Ji, Ki, Li, Mi, Ni, Oi) { var Pi = [[Ki, Li], [Ki + Mi, Li], [Ki + Mi, Li + Ni], [Ki, Li + Ni]]; fb(Ji, Pi, Oi || Mc.parede, "#555", 0.18); df(Ji, Pi, Mc.passo); }
function Oc(Ji, Ki, Li, Mi) { Ji.linha(Ki, Mi, Li, Mi, "HID-TITULO"); for (var Ni = Ki + 1; Ni < Li; Ni += Mc.terraPasso) Ji.linha(Ni, Mi, Ni - 1.2, Mi + 1.2, "HID-COTA"); }
function Pc(Ji, Ki, Li, Mi, Ni, Oi) {
var Pi = Math.min(Ki, Li), Qi = Math.max(Ki, Li);
fb(Ji, [[Pi, Mi - Ni], [Qi, Mi - Ni], [Qi, Mi + Ni], [Pi, Mi + Ni]], Oi, "#333", 0.2);
Ji.add('<line x1="' + G(Pi) + '" y1="' + G(Mi) + '" x2="' + G(Qi) + '" y2="' + G(Mi) + '" stroke="#333" stroke-width="0.1" stroke-dasharray="1.6 0.5 0.3 0.5" data-cam="HID-EIXO"/>');
}
function Qc(Ji, Ki) { var Li = Ji.E.camadas[Ki]; return Li && Li.cor ? Li.cor : "#888"; }
function Rc(Ji, Ki) {
var Li = Ki.w * 0.56, Mi = Ki.h * 0.62, Ni = Ki.x + Ki.w * 0.22, Oi = Ki.y + Ki.h * 0.2, Pi = Math.max(0.8, Li * 0.05), Qi = [], Ri = Qc(Ji, "HID-ES-TUBO");
Nc(Ji, Ki.x, Oi - 2.2, Ni - Ki.x, 2.2, Mc.concreto); Nc(Ji, Ni + Li, Oi - 2.2, Ki.x + Ki.w - Ni - Li, 2.2, Mc.concreto);
Oc(Ji, Ki.x, Ki.x + Ki.w, Oi + Mi + 2.5);
Nc(Ji, Ni, Oi, Pi, Mi); Nc(Ji, Ni + Li - Pi, Oi, Pi, Mi); Nc(Ji, Ni, Oi + Mi - Pi, Li, Pi);
var Si = Oi + Mi * 0.58; fb(Ji, [[Ni + Pi, Si], [Ni + Li - Pi, Si], [Ni + Li - Pi, Oi + Mi - Pi], [Ni + Pi, Oi + Mi - Pi]], Mc.agua, null, 0);
Ji.add('<line x1="' + G(Ni + Pi) + '" y1="' + G(Si) + '" x2="' + G(Ni + Li - Pi) + '" y2="' + G(Si) + '" stroke="' + Mc.aguaLinha + '" stroke-width="0.25" data-cam="HID-EIXO"/>');
Ji.linha(Ni + Li * 0.42, Si - 1.5, Ni + Li * 0.42 + 2, Si - 1.5, "HID-COTA"); Ji.linha(Ni + Li * 0.42 + 0.5, Si - 0.9, Ni + Li * 0.42 + 1.5, Si - 0.9, "HID-COTA");
Nc(Ji, Ni + Li * 0.58, Oi + Mi * 0.18, Pi * 0.8, Mi * 0.62);
fb(Ji, [[Ni - 1.2, Oi - 1.4], [Ni + Li + 1.2, Oi - 1.4], [Ni + Li + 1.2, Oi], [Ni - 1.2, Oi]], "#bdbdbd", "#333", 0.2);
for (var Ti = 1; Ti < 9; Ti++) Ji.linha(Ni + Li * Ti / 9, Oi - 1.4, Ni + Li * Ti / 9, Oi, "HID-SIMBOLO");
var Ui = Mi * 0.035, Vi = Mi * 0.045;
Pc(Ji, Ki.x, Ni + Pi, Oi + Mi * 0.3, Ui, Ri); Pc(Ji, Ni + Li - Pi, Ki.x + Ki.w, Oi + Mi * 0.72, Vi, Ri);
Qi.push({ p: [Ni + Li * 0.3, Oi - 0.7], t: "GRELHA E PORTA-GRELHA (no nível do piso acabado)" });
Qi.push({ p: [Ki.x + 2, Oi + Mi * 0.3], t: "ENTRADAS DN 40 (lavatório, ralo do box) - acima do fecho" });
Qi.push({ p: [Ni + Li * 0.58 + Pi * 0.4, Oi + Mi * 0.3], t: "SEPTO DO SIFÃO" });
Qi.push({ p: [Ni + Li * 0.3, Si], t: "FECHO HÍDRICO >= 50 mm (NBR 8160)" });
Qi.push({ p: [Ni + Li + 3, Oi + Mi * 0.72], t: "SAÍDA (DN da planta), i >= mínima do DN" });
Qi.push({ p: [Ni + 1, Oi - 1.1], t: "CONTRAPISO / PISO ACABADO" });
return Qi;
}
function Sc(Ji, Ki, Li, Mi, Ni) {
var Oi = Ki.w * 0.6, Pi = Ki.h * 0.6, Qi = Ki.x + Ki.w * 0.2, Ri = Ki.y + Ki.h * 0.16, Si = Ni ? Math.max(1.4, Oi * 0.11) : Math.max(0.8, Oi * 0.05), Ti = [];
var Ui = Mi ? "HID-ES-TUBO" : "HID-AF-TUBO", Vi = Qc(Ji, Ui);
Oc(Ji, Ki.x, Qi, Ri); Oc(Ji, Qi + Oi, Ki.x + Ki.w, Ri);
Nc(Ji, Qi, Ri, Si, Pi, Ni ? Mc.tijolo : Mc.parede); Nc(Ji, Qi + Oi - Si, Ri, Si, Pi, Ni ? Mc.tijolo : Mc.parede);
Nc(Ji, Qi - (Ni ? 1.2 : 0), Ri + Pi, Oi + (Ni ? 2.4 : 0), Ni ? 2.4 : Si, Mc.concreto);
Nc(Ji, Qi - 0.8, Ri - 2, Oi + 1.6, 2, Mc.concreto);
var Wi = Ri + Pi, Xi = Qi + Oi / 2, Yi = (Oi - 2 * Si) * 0.18, Zi = [];
var _i = Ri + Pi * 0.74; fb(Ji, [[Qi + Si, _i], [Qi + Oi - Si, _i], [Qi + Oi - Si, Wi], [Qi + Si, Wi]], Mi ? "#e6efe2" : Mc.agua, null, 0);
for (var $i = 0; $i <= 12; $i++) { var aj = Math.PI * $i / 12; Zi.push([Xi - Yi * Math.cos(aj), Wi - Yi * 0.1 - Math.sin(aj) * Yi * 0.5]); }
Ji.poli(Zi, "HID-SIMBOLO", false);
var bj = Pi * 0.04; Pc(Ji, Ki.x, Qi + Si, Ri + Pi * 0.7, bj, Vi); Pc(Ji, Qi + Oi - Si, Ki.x + Ki.w, Ri + Pi * 0.78, bj, Vi);
var cj = [[Xi, Ri - 1], [Ki.x + 3, Ri + Pi * 0.7], [Qi + Oi + 3, Ri + Pi * 0.78], [Xi, Wi - Yi * 0.5], [Xi, Wi + 1.2], [Qi + Si * 0.5, Ri + Pi * 0.4]];
Li.forEach(function (dj, ej) { if (cj[ej]) Ti.push({ p: cj[ej], t: dj }); });
if (Ni) Ti.push({ p: [Qi + Si * 0.5, Ri + Pi * 0.25], t: "ALVENARIA DE TIJOLO MACIÇO, REBOCO INTERNO IMPERMEÁVEL" });
return Ti;
}
function Tc(Ji, Ki, Li) {
var Mi = [], Ni = Ki.w * 0.55, Oi = Ki.h * 0.62, Pi = Li.diametro != null && Li.altura != null;
if (Pi) { var Qi = Math.min(Ki.w * 0.6 / Li.diametro, Ki.h * 0.7 / Li.altura); Ni = Li.diametro * Qi; Oi = Li.altura * Qi; }
var Ri = Ki.x + Ki.w * 0.2, Si = Ki.y + Ki.h * 0.12;
fb(Ji, [[Ri + 0.8, Si + Oi * 0.25], [Ri + Ni - 0.8, Si + Oi * 0.25], [Ri + Ni - 0.8, Si + Oi - 0.8], [Ri + 0.8, Si + Oi - 0.8]], Mc.agua, null, 0);
Nc(Ji, Ri, Si + 1.6, 0.8, Oi - 1.6); Nc(Ji, Ri + Ni - 0.8, Si + 1.6, 0.8, Oi - 1.6); Nc(Ji, Ri, Si + Oi - 0.8, Ni, 0.8);
fb(Ji, [[Ri - 1, Si], [Ri + Ni + 1, Si], [Ri + Ni + 1, Si + 1.6], [Ri - 1, Si + 1.6]], "#9e9e9e", "#333", 0.2);
Nc(Ji, Ri - 2, Si + Oi, Ni + 4, 2.2, Mc.concreto);
Ji.add('<line x1="' + G(Ri + 0.8) + '" y1="' + G(Si + Oi * 0.25) + '" x2="' + G(Ri + Ni - 0.8) + '" y2="' + G(Si + Oi * 0.25) + '" stroke="' + Mc.aguaLinha + '" stroke-width="0.25" data-cam="HID-EIXO"/>');
Ji.linha(Ri - Ki.w * 0.16, Si + Oi * 0.12, Ri, Si + Oi * 0.12, "HID-AF-TUBO");
Ji.linha(Ri + Ni, Si + Oi * 0.18, Ri + Ni + Ki.w * 0.16, Si + Oi * 0.18, "HID-AF-TUBO");
Ji.linha(Ri + Ni, Si + Oi * 0.9, Ri + Ni + Ki.w * 0.16, Si + Oi * 0.9, "HID-AF-TUBO");
Ji.linha(Ri + Ni * 0.5, Si + Oi, Ri + Ni * 0.5, Si + Oi + Ki.h * 0.08, "HID-AF-TUBO");
Mi.push({ p: [Ri + Ni * 0.4, Si], t: "TAMPA" });
Mi.push({ p: [Ri - Ki.w * 0.12, Si + Oi * 0.12], t: "ENTRADA COM BOIA" });
Mi.push({ p: [Ri + Ni * 0.5, Si + Oi * 0.25], t: "NÍVEL DE OPERAÇÃO" });
Mi.push({ p: [Ri + Ni + Ki.w * 0.1, Si + Oi * 0.18], t: "EXTRAVASOR" });
Mi.push({ p: [Ri + Ni + Ki.w * 0.1, Si + Oi * 0.9], t: "SAÍDA (barrilete)" });
Mi.push({ p: [Ri + Ni * 0.5, Si + Oi + Ki.h * 0.08], t: "LIMPEZA (COM REGISTRO)" });
if (Li.diametro != null) Mi.push({ p: [Ri + Ni * 0.5, Si + Oi * 0.5], t: "Ø " + J(Li.diametro, 2) + " m (família colocada)" });
if (Li.altura != null) Mi.push({ p: [Ri, Si + Oi * 0.5], t: "H " + J(Li.altura, 2) + " m" });
Mi.fonte = (Pi ? "Perfil na proporção da caixa colocada no projeto" : "Dimensões da caixa não informadas pela família: perfil esquemático") + (Li.tipo ? " (" + Li.tipo + ")" : "") + ".";
return Mi;
}
function Uc(Ji, Ki, Li, Mi, Ni, Oi, Pi) {
var Qi = Ji.E.T.minimo, Ri = g().K;
Ji.texto(Li, Mi + Qi, "CAIXAS D'ÁGUA DO PROJETO (valores da família colocada)", Qi, { peso: 0.16 });
var Si = Mi + Qi * (1 + Ri.caixaAlt * b.notaLinha);
Pi.forEach(function (Vi) {
var Wi = Vi.nome + " - " + (Vi.tipo || "caixa d'água") + " | " + (Vi.volume != null ? "volume " + String(Math.round(Vi.volume)).replace(/\B(?=(\d{3})+(?!\d))/g, ".") + " L" : "volume a confirmar") + (Vi.diametro != null ? " | Ø " + J(Vi.diametro, 2) + " m" : "") + (Vi.altura != null ? " | H " + J(Vi.altura, 2) + " m" : "") + " | base +" + J(Vi.y, 2) + " m";
Ki.AP.quebrar(Wi, Qi, Ni).forEach(function (Xi) { if (Si + Qi <= Oi) Ji.texto(Li, Si + Qi, Xi, Qi, {}); Si += Qi * b.notaLinha; });
Si += b.notaEntre;
});
if (Pi.length > 1) { var Ti = 0, Ui = true; Pi.forEach(function (Vi) { if (Vi.volume == null) Ui = false; else Ti += Vi.volume; }); if (Ui && Si + Qi <= Oi) Ji.texto(Li, Si + Qi, "Reservação total: " + String(Math.round(Ti)).replace(/\B(?=(\d{3})+(?!\d))/g, ".") + " L em " + Pi.length + " caixas interligadas.", Qi, {}); }
}
function Vc(Ji, Ki, Li) {
var Mi = [], Ni = Ki.x + Ki.w * 0.05, Oi = Ki.y + Ki.h * 0.06, Pi = Ki.w * 0.45, Qi = Ki.h * 0.28;
Ji.ret(Ni, Oi, Pi, Qi, "HID-SIMBOLO");
Ji.linha(Ni + 1, Oi + Qi * 0.25, Ni + Pi - 1, Oi + Qi * 0.25, "HID-EIXO");
Ji.linha(Ni - Ki.w * 0.04, Oi + Qi * 0.15, Ni, Oi + Qi * 0.15, "HID-AF-TUBO");
Ji.linha(Ni + Pi, Oi + Qi * 0.2, Ni + Pi + Ki.w * 0.08, Oi + Qi * 0.2, "HID-AF-TUBO");
var Ri = Oi + Qi + Ki.h * 0.12, Si = Li.length ? Li : ["AF-1"], Ti = Si.slice(0, b.barMax), Ui = [], Vi = g().K.regC / 2;
if (Si.length > Ti.length) Ti[Ti.length - 1] = Ti[Ti.length - 1] + " a " + Si[Si.length - 1];
Ji.linha(Ni + Pi * 0.3, Oi + Qi, Ni + Pi * 0.3, Ri, "HID-AF-TUBO");
Ji.linha(Ni + Pi * 0.3, Ri, Ni + Pi * 0.3 + Ki.w * 0.08 * Ti.length + Ki.w * 0.05, Ri, "HID-AF-TUBO");
Ti.forEach(function (Xi, Yi) {
var Zi = Ni + Pi * 0.3 + Ki.w * 0.08 * (Yi + 1); Ui.push(Zi);
Ji.linha(Zi, Ri, Zi, Ri + Ki.h * 0.3, "HID-AF-TUBO");
var _i = Ri + Ki.h * 0.1; Ji.linha(Zi - Vi, _i - Vi, Zi + Vi, _i + Vi, "HID-SIMBOLO"); Ji.linha(Zi - Vi, _i + Vi, Zi + Vi, _i - Vi, "HID-SIMBOLO");
Ji.ponto(Zi, Ri, g().K.rTe, "#000");
Mi.push({ p: [Zi, Ri + Ki.h * 0.3], t: "COLUNA " + Xi + " (RG no início)" });
});
var Wi = Oi + Qi; Ji.linha(Ni + Pi * 0.75, Wi, Ni + Pi * 0.75, Wi + Ki.h * 0.06, "HID-AF-TUBO");
Mi.push({ p: [Ni - Ki.w * 0.04, Oi + Qi * 0.15], t: "ALIMENTAÇÃO (TORNEIRA DE BOIA)" });
Mi.push({ p: [Ni + Pi + Ki.w * 0.08, Oi + Qi * 0.2], t: "EXTRAVASOR" });
Mi.push({ p: [Ni + Pi * 0.75, Wi + Ki.h * 0.06], t: "LIMPEZA (COM REGISTRO)" });
Mi.push({ p: [Ni + Pi * 0.3, Ri], t: "BARRILETE (DN no esquema vertical)" });
return Mi;
}
function Wc(Ji) {
var Ki = [], Li = Ji && Ji.estado, Mi = Ji && Ji.avaliarFam;
D(Li && Li.familias).forEach(function (Ni) {
if (E(Ni.famId) !== "hid-hidrometro" || typeof Mi !== "function") return;
var Oi = null, Pi = null, Qi = {}, Ri; for (Ri in Ni.inst || {}) Qi[Ri] = Ni.inst[Ri]; Qi.Tampa_relojoaria_aberta = true;
try { Oi = Mi(Ni.famId, Ni.tipoId, Ni.inst || {}); Pi = Mi(Ni.famId, Ni.tipoId, Qi); } catch (Ti) { Oi = null; }
if (Oi && Oi.ok) { var Si = Ki.length + 1; Ki.push({ id: E(Ni.id), nome: E(Ni.inst && Ni.inst.Nome) || ("HM-" + (Si < 10 ? "0" : "") + Si), tipoId: E(Ni.tipoId), av: Oi, aberta: Pi && Pi.ok ? Pi : Oi }); }
});
return Ki;
}
function Xc(Ji) {
var Ki = Ji && Ji.estado, Li = {}; D(Ki && Ki.familias).forEach(function (Mi) { Li[E(Mi.id)] = Mi; });
return Wc(Ji).map(function (Mi) {
var Ni = Li[Mi.id], Oi = Mi.av.valores || {}, Pi = F(Oi.Xc, 0), Qi = F(Oi.Z_eixo, 0), Ri = F(Ni.rotY, F(Ni.inst && Ni.inst.rotY, 0)), Si = Math.cos(Ri), Ti = Math.sin(Ri);
return { id: Mi.id, nome: "HIDRÔMETRO " + Mi.nome, x: F(Ni.x, 0) + Pi * Si + Qi * Ti, y: F(Ni.y, 0) + F(Oi.Y_eixo, 0), z: F(Ni.z, 0) - Pi * Ti + Qi * Si };
});
}
var Yc = { escalas: [10, 20, 25, 50], escIso: [5, 10, 20], cotaC: 0.28, aba: 0.07, acima: 0.1, reboco: 0.02, soleira: 0.02, baixo: 0.14, vaoQuebra: 0.03, base: 48,
face: "#eeece7", nicho: "#d3cfc6", reboco_cor: "#f7f5f0", porta: "#b9c0c7", concreto: "#dcdcda", cota: "#000000", tracado: "1.6 0.9", eixo: "5 1 0.6 1" };
function Zc(Ji, Ki, Li, Mi) {
var Ni = d("HidHidrometro", "./hidhidrometro.js"), Oi = d("HidPecaReal", "./hidpecareal.js"), Pi = [], Qi = Li.av.valores || {};
Ji._hmLegenda = []; if (!Ni || !Oi || !D(Li.av.solidos).length) return Pi;
var Ri = Ki.w / 0.6 - 6, Si = Ki.h / 0.62 - 22, Ti = Ki.x, Ui = Ki.y - 2, Vi = Ui + Si - Yc.base;
var Wi = _c(Qi.Nicho_largura), Xi = _c(Qi.Nicho_altura), Yi = _c(Qi.Peitoril), Zi = _c(Qi.Y_eixo), _i = _c(Qi.Altura_topo_abrigo), $i = _c(Qi.Espessura_parede) || 0.15, aj = _c(Qi.Fundo);
var bj = _c(Qi.Z_eixo), cj = _c(Qi.Profundidade_nicho) || $i, dj = _c(Qi.Kit_comprimento), ej = _c(Qi.R_tubo) || _c(Qi.DN_agua) / 2000, fj = _c(Qi.Comprimento_joelho), gj = _c(Qi.DN_agua), hj = _c(Qi.X0);
var ij = [], jj = {};
function kj(yk, zk) { if (jj[yk]) return jj[yk]; ij.push(zk); jj[yk] = ij.length; return ij.length; }
var lj = {}; D(Li.av.solidos).forEach(function (yk) { lj[yk.id] = true; });
if (lj.registro_e) kj("re", "Registro de esfera na entrada"); if (lj.tubete_e) kj("tu", _c(Qi.Flange_diametro) > 0 ? "Flange de ligação" : "Tubete e porca de união");
kj("hm", "Hidrômetro " + E(Qi.Principio) + " DN " + E(Qi.DN_nominal)); kj("rl", "Relojoaria com tampa de leitura"); if (lj.lacre) kj("la", "Lacre da união");
if (lj.retencao) kj("rt", "Válvula de retenção"); if (lj.registro_s) kj("rs", "Registro de esfera na saída");
if (lj.joelho_e) kj("jo", "Joelho 90° DN " + gj); if (lj.prumada_e) kj("pr", "Prumadas DN " + gj + " (rede e distribuição)");
kj("po", "Porta do abrigo com visor"); kj("so", "Soleira de concreto"); kj("pa", "Parede com revestimento"); kj("pi", "Piso acabado / passeio");
Ji._hmLegenda = ij;
function mj(yk, zk, Ak, Bk, Ck, Dk, Ek) { Ji.add('<line x1="' + G(yk) + '" y1="' + G(zk) + '" x2="' + G(Ak) + '" y2="' + G(Bk) + '" stroke="' + (Dk || Yc.cota) + '" stroke-width="' + Ck + '"' + (Ek ? ' stroke-dasharray="' + Ek + '"' : "") + ' data-cam="HID-SIMBOLO"/>'); }
function nj(yk, zk, Ak, Bk, Ck, Dk) { fb(Ji, [[yk, zk], [Ak, zk], [Ak, Bk], [yk, Bk]], Ck, Dk ? "#222" : null, Dk || 0); }
function oj(yk, zk, Ak, Bk) { var Ck = [[yk, zk], [Ak, zk], [Ak, Bk], [yk, Bk]]; fb(Ji, Ck, Mc.tijolo, "#222", 0.25); df(Ji, Ck, Mc.passo * 1.4); }
function pj(yk, zk, Ak, Bk) { var Ck = Ji._tituloK, Dk = Ji._tituloMaxW; Ji._tituloK = 0.45; Ji._tituloMaxW = 0; W(Ji, yk, zk, Ak, false, "ESC 1:" + J(Bk, Bk % 1 ? 1 : 0)); Ji._tituloK = Ck; Ji._tituloMaxW = Dk; }
function qj(yk, zk, Ak) { return Ni.malhas(yk, zk).concat(Ak || []); }
function rj(yk, zk, Ak, Bk) { var Ck = [], Dk; for (Dk = 0; Dk < 20; Dk++) Ck.push([yk + ej * Math.cos(Dk * Math.PI / 10), Bk + ej * Math.sin(Dk * Math.PI / 10)]); return Oi.prisma(Ck, zk, Ak, { cor: "#dcd6c4" }); }
function sj(yk, zk, Ak, Bk, Ck, Dk, Ek) {
if (Oi.sombrear) Oi.sombrear(yk, Ek || null);
var Fk = { k: Ak, janela: Bk, px: 9 }; if (Ek) Fk.base = Ek; else Fk.eixo = zk;
var Gk = Oi.vista(yk, Fk); Oi.desenhar(Ji, Gk, Ck, Dk, {}); return Gk;
}
var tj = function (yk) { return !/^(soleira|tampa|prumada_)/.test(yk); };
function uj(yk, zk) { var Ak; for (Ak = 0; Ak < yk.length; Ak++) if (zk(1000 / yk[Ak])) return yk[Ak]; return yk[yk.length - 1]; }
var vj = Wi + 2 * Yc.aba, wj = Math.max(0, Yi - 2 * Yc.baixo - Yc.vaoQuebra), xj = _i + Yc.acima - wj;
var yj = uj(Yc.escalas, function (yk) { return 55 + (vj + $i + Yc.cotaC) * yk <= Ri && xj * yk + 26 + ($i + 0.06) * yk + 22 <= Vi - Ui; }), zj = 1000 / yj;
var Aj = Ti + 29, Bj = Ui + 16, Cj = -vj / 2, Dj = vj / 2, Ej = _i + Yc.acima, Fj = Math.min(Yc.baixo, Yi / 2), Gj = Fj + Yc.vaoQuebra;
function Hj(yk) { return !wj ? yk : yk <= Fj ? yk : yk >= Gj + wj ? yk - wj : Fj + (yk - Fj) * Yc.vaoQuebra / (Yc.vaoQuebra + wj); }
function Ij(yk) { return Aj + (yk - Cj) * zj; }
function Jj(yk) { return Bj + (Hj(Ej) - Hj(yk)) * zj; }
var Kj = Jj(0);
pj(Ti, Ui, "ELEVAÇÃO FRONTAL", yj);
nj(Ij(Cj), Jj(Ej), Ij(Dj), Kj, Yc.face);
nj(Ij(-Wi / 2), Jj(Yi + Xi), Ij(Wi / 2), Jj(Yi), Yc.nicho, 0.35);
mj(Ij(-Wi / 2) + 1, Jj(Yi + Xi) + 1, Ij(Wi / 2) - 1, Jj(Yi + Xi) + 1, 0.13, "#8d887d"); mj(Ij(-Wi / 2) + 1, Jj(Yi + Xi) + 1, Ij(-Wi / 2) + 1, Jj(Yi) - 1, 0.13, "#8d887d");
nj(Ij(-Wi / 2), Jj(Yi + Yc.soleira), Ij(Wi / 2), Jj(Yi), Yc.concreto, 0.25);
if (lj.prumada_e) [hj, -hj].forEach(function (yk) { [-ej, ej].forEach(function (zk) { mj(Ij(yk + zk), Jj(Yi), Ij(yk + zk), Kj, 0.18, "#333", Yc.tracado); }); mj(Ij(yk), Jj(Yi), Ij(yk), Kj + 3, 0.1, "#444", Yc.eixo); });
var Lj = qj(Li.av, tj, lj.prumada_e ? [rj(hj, Yi + Yc.soleira, Zi - fj, bj), rj(-hj, Yi + Yc.soleira, Zi - fj, bj)] : []);
sj(Lj, "z", zj, { u0: -Wi / 2, u1: Wi / 2, v0: Yi + Yc.soleira, v1: Yi + Xi }, Ij(-Wi / 2), Jj(Yi + Xi));
var Mj = 0.015, Nj = _c(Qi.Xc), Oj = Zi + _c(Qi.Altura_acima_eixo) * 0.6;
[[-Wi / 2 - Mj, Yi - Mj, Wi / 2 + Mj, Yi + Xi + Mj], [Nj - 0.07, Oj - 0.045, Nj + 0.07, Oj + 0.045]].forEach(function (yk) {
var zk = Ij(yk[0]), Ak = Jj(yk[3]), Bk = Ij(yk[2]), Ck = Jj(yk[1]); mj(zk, Ak, Bk, Ak, 0.18, "#333", Yc.tracado); mj(zk, Ck, Bk, Ck, 0.18, "#333", Yc.tracado); mj(zk, Ak, zk, Ck, 0.18, "#333", Yc.tracado); mj(Bk, Ak, Bk, Ck, 0.18, "#333", Yc.tracado);
});
hd(Ji, Ij(Wi / 2 - 0.05), (Jj(Ej) + Jj(Yi + Xi)) / 2 - 1, jj.po, Ij(Wi / 2 - 0.09), Jj(Yi + Xi + Mj), Mi);
if (wj) [Fj, Gj + wj].forEach(function (yk, zk) {
var Ak = Jj(yk), Bk = (Ij(Cj) + Ij(Dj)) / 2;
if (!zk) { nj(Ij(Cj) - 1, Jj(Gj + wj), Ij(Dj) + 1, Ak, "#ffffff"); }
mj(Ij(Cj) - 2, Ak, Bk - 2, Ak, 0.18); mj(Bk - 2, Ak, Bk - 0.6, Ak - 1.6, 0.18); mj(Bk - 0.6, Ak - 1.6, Bk + 0.6, Ak + 1.6, 0.18); mj(Bk + 0.6, Ak + 1.6, Bk + 2, Ak, 0.18); mj(Bk + 2, Ak, Ij(Dj) + 2, Ak, 0.18);
});
if (wj && lj.prumada_e) [hj, -hj].forEach(function (yk) { [-ej, ej].forEach(function (zk) { mj(Ij(yk + zk), Jj(Gj + wj), Ij(yk + zk), Jj(Fj), 0.18, "#333", Yc.tracado); }); });
mj(Ij(Cj) - 3, Kj, Ij(Dj) + 3, Kj, 0.5); (function () { for (var yk = Ij(Cj) - 2; yk < Ij(Dj) + 3; yk += 2.4) mj(yk, Kj, yk - 1.8, Kj + 1.8, 0.13); })();
var Pj = Ij(Cj) + 1.5;
[["TOPO DO ABRIGO " + J(_i, 2), _i], ["EIXO " + J(Zi, 2), Zi], ["PEITORIL " + J(Yi, 2), Yi], ["PISO 0,00", 0]].forEach(function (yk) {
var zk = Jj(yk[1]); mj(Ti, zk, Pj + (yk[1] === Zi ? Ij(-Wi / 2) - Pj - 2 : 2), zk, 0.13); fb(Ji, [[Pj - 1, zk - 1.7], [Pj + 1, zk - 1.7], [Pj, zk]], "#000000", null, 0); Ji.texto(Ti, zk - 0.7, yk[0], Mi, {});
});
fd(Ji, Ij(-Wi / 2), Ij(Wi / 2), Jj(Ej) - 2.5, "VÃO " + J(Wi, 2), Mi);
gd(Ji, Ij(Dj) + 3, Jj(Yi + Xi), Jj(Yi), J(Xi, 2), Mi);
var Qj = Kj + 5.6;
if (lj.prumada_e) { Ji.texto(Ij(hj) + 1, Qj, "ENTRADA DN" + gj, Mi, { al: "C" }); Ji.texto(Ij(hj) + 1, Qj + Mi * 1.35, "da rede", Mi, { al: "C" }); Ji.texto(Ij(-hj) - 1, Qj, "SAÍDA DN" + gj, Mi, { al: "C" }); Ji.texto(Ij(-hj) - 1, Qj + Mi * 1.35, "distribuição", Mi, { al: "C" }); }
else { Ji.texto(Ij(-Wi / 2), Qj, "ENTRADA DN" + gj, Mi, {}); Ji.texto(Ij(Wi / 2), Qj, "SAÍDA DN" + gj, Mi, { al: "D" }); }
var Rj = Qj + Mi * 1.35 + 5, Sj = $i / 2;
pj(Ti, Rj, "PLANTA (corte pelo eixo)", yj);
var Tj = Rj + 14; function Uj(yk) { return Tj + (yk + Sj) * zj; }
oj(Ij(Cj), Uj(-Sj), Ij(-Wi / 2), Uj(Sj)); oj(Ij(Wi / 2), Uj(-Sj), Ij(Dj), Uj(Sj));
if (aj > 0.001) oj(Ij(-Wi / 2), Uj(-Sj), Ij(Wi / 2), Uj(-Sj + aj));
[[Cj, -Wi / 2], [Wi / 2, Dj]].forEach(function (yk) { nj(Ij(yk[0]), Uj(Sj - Yc.reboco), Ij(yk[1]), Uj(Sj), Yc.reboco_cor, 0.18); nj(Ij(yk[0]), Uj(-Sj), Ij(yk[1]), Uj(-Sj + Yc.reboco), Yc.reboco_cor, 0.18); });
nj(Ij(-Wi / 2), Uj(-Sj + aj), Ij(Wi / 2), Uj(Sj), Yc.concreto, 0.25);
var Vj = qj(Li.av, tj);
sj(Vj, "cima", zj, { u0: -Wi / 2, u1: Wi / 2, v0: -Sj, v1: Sj }, Ij(-Wi / 2), Uj(-Sj));
nj(Ij(-Wi / 2), Uj(Sj) - Math.max(0.5, 0.008 * zj), Ij(Wi / 2), Uj(Sj), Yc.porta, 0.18);
fd(Ji, Ij(-dj / 2), Ij(dj / 2), Uj(Sj) + 5, "KIT " + J(dj, 2), Mi);
gd(Ji, Ij(Cj) - 11, Uj(-Sj), Uj(Sj), J($i, 2), Mi);
var Wj = Ij(_c(Qi.Xc));
mj(Wj, Uj(-Sj) - 4, Wj, Uj(-Sj) - 1, 0.35); mj(Wj, Uj(Sj) + 7, Wj, Uj(Sj) + 10, 0.35); Ji.texto(Wj + 1.2, Uj(-Sj) - 1.6, "A", Mi, {}); Ji.texto(Wj + 1.2, Uj(Sj) + 10, "A", Mi, {});
var Xj = Uj(Sj) + 12;
var Yj = Ij(Dj) + 14, Zj = -Sj - 0.12, _j = Sj + 0.16;
pj(Yj, Ui, "CORTE A-A", yj);
function $j(yk) { return Yj + 6 + (yk - Zj) * zj; }
oj($j(-Sj), Jj(Ej), $j(Sj), Jj(Yi + Xi)); oj($j(-Sj), Jj(Yi), $j(Sj), Kj);
if (aj > 0.001) oj($j(-Sj), Jj(Yi + Xi), $j(-Sj + aj), Jj(Yi));
nj($j(-Sj), Jj(Ej), $j(-Sj + Yc.reboco), Kj, Yc.reboco_cor, 0.18); nj($j(Sj - Yc.reboco), Jj(Ej), $j(Sj), Jj(Yi + Xi), Yc.reboco_cor, 0.18); nj($j(Sj - Yc.reboco), Jj(Yi), $j(Sj), Kj, Yc.reboco_cor, 0.18);
nj($j(-Sj + aj), Jj(Yi + Xi), $j(Sj), Jj(Yi), Yc.face);
nj($j(Sj - cj), Jj(Yi + Yc.soleira), $j(Sj + 0.015), Jj(Yi), Yc.concreto, 0.3);
if (lj.prumada_e) [-ej, ej].forEach(function (yk) { mj($j(bj + yk), Jj(Yi), $j(bj + yk), Kj, 0.18, "#333", Yc.tracado); });
var ak = qj(Li.av, tj, lj.prumada_e ? [rj(hj, Yi + Yc.soleira, Zi - fj, bj)] : []);
sj(ak, "-x", zj, { u0: Sj - cj, u1: Sj, v0: Yi + Yc.soleira, v1: Yi + Xi }, $j(Sj - cj), Jj(Yi + Xi));
nj($j(Sj) - Math.max(0.5, 0.008 * zj), Jj(Yi + Xi), $j(Sj), Jj(Yi + Yc.soleira), Yc.porta, 0.25);
mj($j(Sj), Jj(Oj + 0.045), $j(Sj), Jj(Oj - 0.045), 0.9, "#8ecbf0");
if (wj) { nj($j(Zj), Jj(Gj + wj), $j(Sj) + 1, Jj(Fj), "#ffffff"); [Fj, Gj + wj].forEach(function (yk) { var zk = Jj(yk), Ak = $j(0); mj($j(-Sj) - 2, zk, Ak - 1.4, zk, 0.18); mj(Ak - 1.4, zk, Ak - 0.4, zk - 1.4, 0.18); mj(Ak - 0.4, zk - 1.4, Ak + 0.4, zk + 1.4, 0.18); mj(Ak + 0.4, zk + 1.4, Ak + 1.4, zk, 0.18); mj(Ak + 1.4, zk, $j(Sj) + 2, zk, 0.18); });
if (lj.prumada_e) [-ej, ej].forEach(function (yk) { mj($j(bj + yk), Jj(Gj + wj), $j(bj + yk), Jj(Fj), 0.18, "#333", Yc.tracado); }); }
mj($j(Zj), Kj, $j(_j), Kj, 0.5); (function () { for (var yk = $j(Zj) + 2; yk < $j(_j); yk += 2.4) mj(yk, Kj, yk - 1.8, Kj + 1.8, 0.13); })();
Ji.texto($j(Zj), Kj - 1, "interior", Mi, {}); Ji.texto($j(_j), Kj - 1, "rua", Mi, { al: "D" });
fd(Ji, $j(-Sj), $j(Sj), Kj + 6, J($i, 2), Mi);
if (aj > 0.001) { fd(Ji, $j(-Sj + aj), $j(Sj), Jj(Ej) - 2.5, "", Mi); Ji.texto(($j(-Sj + aj) + $j(Sj)) / 2, Jj(Ej) - 5, "NICHO " + J(cj, 2), Mi, { al: "C" }); }
var bk = $j(_j) + 5;
[["po", Sj - 0.004, Yi + Xi * 0.85], ["pa", Sj * 0.2, Yi + Xi + Yc.acima * 0.55], ["so", Sj + 0.01, Yi + Yc.soleira / 2], ["pi", Sj + 0.1, 0]].forEach(function (yk, zk) {
var Ak = Jj(yk[2]), Bk = zk === 0 ? Jj(Yi + Xi * 0.85) : zk === 1 ? Jj(Yi + Xi) - 7 : zk === 2 ? Jj(Yi) + 2 : Kj + 4.5;
hd(Ji, bk, Bk, jj[yk[0]], $j(yk[1]), Ak, Mi);
});
var ck = Ij(Dj) + 2, dk = Kj + 9, ek = Ti + Ri + 2 - ck, fk = Vi - dk - 12;
var gk = Oi.axono(Math.PI / 4, Math.atan(Math.SQRT1_2)), hk = Zi - fj, ik = lj.prumada_e ? [rj(hj, hk - 0.03, hk, bj), rj(-hj, hk - 0.03, hk, bj)] : [];
var jk = qj(Li.aberta || Li.av, tj, ik), kk = Oi.janelaDe(jk, { base: gk }, 0.001);
var lk = uj(Yc.escIso, function (yk) { return (kk.u1 - kk.u0) * yk <= ek && (kk.v1 - kk.v0) * yk + 9 <= fk; }), mk = 1000 / lk;
pj(ck, dk, "ISOMÉTRICA DO KIT", lk);
var nk, ok = ck + (ek - (kk.u1 - kk.u0) * mk) / 2, pk = dk + 12 + (fk - (kk.v1 - kk.v0) * mk) / 2;
nk = sj(jk, null, mk, kk, ok, pk, gk);
function qk(yk) { var zk = Oi.projeta({ base: gk }, yk); return [ok + (zk[0] - kk.u0) * mk, pk + (kk.v1 - zk[1]) * mk]; }
var rk = {}; jk.forEach(function (yk) { if (yk.id) rk[yk.id] = yk; });
function sk(yk, zk) { var Ak = rk[yk]; if (!Ak) return null; var Bk = Oi.caixaDe([Ak]); return qk([(Bk.x0 + Bk.x1) / 2, zk ? Bk.y1 : (Bk.y0 + Bk.y1) / 2, (Bk.z0 + Bk.z1) / 2]); }
var tk = [["re", sk("volante_e", true)], ["tu", sk("porca_e", true) || sk("flange_e", true)], ["hm", sk("corpo")], ["rl", sk("relojoaria", true)], ["la", sk("lacre")], ["rt", sk("retencao", true)], ["rs", sk("volante_s", true)], ["jo", sk("joelhoc_s")],
["pr", ik.length ? qk([hj, hk - 0.02, bj]) : null]].filter(function (yk) { return yk[1] && jj[yk[0]]; });
var uk = pk + nk.h / 2, vk = function (yk) { return yk[0] !== "hm" && yk[1][1] <= uk; }, wk = tk.filter(vk), xk = tk.filter(function (yk) { return !vk(yk); });
[[wk, Math.max(dk + 12, pk - 2.5)], [xk, Math.min(Vi - 2.5, pk + nk.h + 2.5)]].forEach(function (yk) {
var zk = yk[0].slice().sort(function (Ck, Dk) { return Ck[1][0] - Dk[1][0]; }), Ak = zk.length > 1 ? Math.min(14, (nk.w - 6) / (zk.length - 1)) : 0, Bk = ok + nk.w / 2 - Ak * (zk.length - 1) / 2;
zk.forEach(function (Ck, Dk) { hd(Ji, Bk + Dk * Ak, yk[1], jj[Ck[0]], Ck[1][0], Ck[1][1], Mi); });
});
return Pi;
}
function _c(Ji) { var Ki = Number(Ji); return isFinite(Ki) ? Ki : 0; }
function $c(Ji, Ki, Li, Mi, Ni, Oi, Pi) {
var Qi = Ji.E.T.minimo, Ri = Ji._hmLegenda || [], Si = 3, Ti = Math.ceil(Ri.length / Si), Ui = Qi * 1.6, Vi = d("HidHidrometro", "./hidhidrometro.js"), Wi = tf();
var Xi = [], Yi = Pi.map(function (bj) {
var cj = bj.av.valores || {}, dj = Vi.concessionaria(Math.round(_c(cj.Concessionaria) || Vi.ALTURA.concessionariaPadrao)), ej = Vi.rotuloConcessionaria(cj);
var fj = [E(cj.Conferir), /pendente|a confirmar/i.test(ej) ? "altura do abrigo: " + ej : ""].filter(function (ij) { return ij; });
if (fj.length && Ki.avisos) { var gj = "Hidrômetro " + bj.nome + " (" + E(cj.Fabricante) + "): conferir — " + fj.join("; "); if (Ki.avisos.indexOf(gj) < 0) Ki.avisos.push(gj); }
var hj = E(cj.Fabricante) + (E(cj.Edicao_ficha) ? ", " + E(cj.Edicao_ficha) : "") + (_c(cj.Pagina_ficha) ? ", p. " + _c(cj.Pagina_ficha) : ""); if (Xi.indexOf(hj) < 0) Xi.push(hj);
return { v: cj, nome: bj.nome, resumo: bj.nome + " - " + E(cj.Fabricante) + " " + E(cj.Principio) + " DN " + E(cj.DN_nominal) + " | Qn " + J(_c(cj.Vazao_nominal_m3h), 2) + " m³/h | topo do abrigo " + J(_c(cj.Altura_topo_abrigo), 2) + " m" + (dj ? " (padrão " + E(dj.nome).split(" —")[0] + ")" : "") };
});
var Zi = ["Fonte das cotas do medidor: " + Xi.join("; ") + ". Rosca, porca e tubete: NBR 8194.", "Cotas e níveis em metros, do piso acabado. Vistas geradas da peça do modelo."];
var _i = 0; Zi.concat(Yi.map(function (bj) { return bj.resumo; })).forEach(function (bj) { _i += Ki.AP.quebrar(bj, Qi, Ni).length; });
var $i = Ti * Ui + 3 + (Yi.length + 1) * Qi * 1.95 + _i * Qi * b.notaLinha + 3, aj = Oi - $i;
Ri.forEach(function (bj, cj) { var dj = Math.floor(cj / Ti), ej = Li + dj * Ni / Si + cd.bola, fj = aj + (cj % Ti) * Ui + Ui / 2;
Ji.add('<circle cx="' + G(ej) + '" cy="' + G(fj) + '" r="' + cd.bola * 0.8 + '" fill="#ffffff" stroke="' + cd.verm + '" stroke-width="0.25" data-cam="HID-COTA"/>'); Ji.texto(ej, fj + Qi * 0.36, String(cj + 1), Qi * 0.9, { al: "C" }); Ji.texto(ej + cd.bola + 1.2, fj + Qi * 0.36, bj, Qi, {}); });
aj += Ti * Ui + 3;
aj = Wi.tabela(Ji, Li, aj, Ni, ["ID", "FABRICANTE", "DN", "Qn (m³/h)", "Qmáx (m³/h)", "COMPR. (mm)", "ALTURA (mm)", "CÓDIGO"], Yi.map(function (bj) {
var cj = bj.v; return [bj.nome, E(cj.Fabricante), E(cj.DN_nominal), J(_c(cj.Vazao_nominal_m3h), 2), J(_c(cj.Vazao_maxima_m3h), 2), J(_c(cj.Comprimento) * 1000, 0), J((_c(cj.Altura_acima_eixo) + _c(cj.Abaixo)) * 1000, 0), E(cj.Codigo)];
}), Qi, Ki.AP.largTexto);
aj += 1;
Yi.forEach(function (bj) { Ki.AP.quebrar(bj.resumo, Qi, Ni).forEach(function (cj) { if (aj + Qi <= Oi) Ji.texto(Li, aj + Qi, cj, Qi, { peso: 0.16 }); aj += Qi * b.notaLinha; }); });
Zi.forEach(function (bj) { Ki.AP.quebrar(bj, Qi, Ni).forEach(function (cj) { if (aj + Qi <= Oi) Ji.texto(Li, aj + Qi, cj, Qi, { cor: cd.cinza }); aj += Qi * b.notaLinha; }); });
}
var ad = ["docol-registro-gaveta-bruto", "docol-registro-gaveta-acabamento", "docol-registro-gaveta-europa", "docol-registro-gaveta-pvc",
"docol-registro-pressao-bruto", "docol-registro-pressao-acabamento", "docol-registro-pressao-soldavel",
"regmono-registro-esfera-soldavel", "regmono-registro-esfera-monobloco-roscavel", "regdesm-registro-esfera-roscavel", "regdesm-registro-esfera-desmontavel", "ppr-registro-esfera"];
var bd = ["tigre-gordura-foto", "tigre-gordura-cotas", "tigre-gordura-partes", "tigre-inspecao-foto", "alvenaria-foto", "amanco-sifonada-foto", "amanco-sifonada-corte"]
.concat(ad.map(function (Ji) { return "hid-fotos/" + Ji; }), ad.map(function (Ji) { return "hid-fotos/" + Ji + "-d"; }));
var cd = { verm: "#c00000", cinza: "#5b6470", bola: 2.1, folga: 3, cab: "#eef1f4" };
function dd(Ji, Ki, Li, Mi, Ni, Oi) {
var Pi = Sd && Sd["fig:" + Ki]; if (!Pi || !Pi.jpeg) return null;
var Qi = Math.min(Ni / Pi.pxW, Oi / Pi.pxH), Ri = Pi.pxW * Qi, Si = Pi.pxH * Qi, Ti = Li + (Ni - Ri) / 2, Ui = Mi + (Oi - Si) / 2, Vi = "g" + Ki.replace(/[^A-Za-z0-9]/g, "");
We = We || {}; We[Vi] = { jpeg: Pi.jpeg, pxW: Pi.pxW, pxH: Pi.pxH };
Ji.traco([[Ti, Ui], [Ti + Ri, Ui], [Ti + Ri, Ui + Si], [Ti, Ui + Si]], true);
Ji.add('<image data-im="' + Vi + '" x="' + G(Ti) + '" y="' + G(Ui) + '" width="' + G(Ri) + '" height="' + G(Si) + '" preserveAspectRatio="none" href="' + Pi.url + '"/>');
return { x: Ti, y: Ui, w: Ri, h: Si };
}
function ed(Ji, Ki, Li, Mi, Ni, Oi, Pi) { Ji.add('<line x1="' + G(Ki) + '" y1="' + G(Li) + '" x2="' + G(Mi) + '" y2="' + G(Ni) + '" stroke="' + (Pi || cd.verm) + '" stroke-width="' + (Oi || 0.13) + '" data-cam="HID-COTA"/>'); }
function fd(Ji, Ki, Li, Mi, Ni, Oi) { var Pi = b.isoRef.corCota, Qi = b.isoRef.tique; ed(Ji, Ki, Mi, Li, Mi, 0, Pi); [Ki, Li].forEach(function (Ri) { ed(Ji, Ri - Qi, Mi + Qi, Ri + Qi, Mi - Qi, b.tiqueCota.mm, Pi); ed(Ji, Ri, Mi - b.delimCota.fora, Ri, Mi + b.delimCota.fora, 0, Pi); }); Ji.texto((Ki + Li) / 2, Mi - 0.8, Ni, Oi, { al: "C", cor: Pi }); }
function gd(Ji, Ki, Li, Mi, Ni, Oi) { var Pi = b.isoRef.corCota, Qi = b.isoRef.tique; ed(Ji, Ki, Li, Ki, Mi, 0, Pi); [Li, Mi].forEach(function (Ri) { ed(Ji, Ki - Qi, Ri + Qi, Ki + Qi, Ri - Qi, b.tiqueCota.mm, Pi); ed(Ji, Ki - b.delimCota.fora, Ri, Ki + b.delimCota.fora, Ri, 0, Pi); }); Ji.texto(Ki + 1.9, (Li + Mi) / 2 + Oi * 0.35, Ni, Oi, { cor: Pi }); }
function hd(Ji, Ki, Li, Mi, Ni, Oi, Pi) {
ed(Ji, Ki, Li, Ni, Oi, 0.18);
Ji.add('<circle cx="' + G(Ki) + '" cy="' + G(Li) + '" r="' + cd.bola + '" fill="#ffffff" stroke="' + cd.verm + '" stroke-width="0.25" data-cam="HID-COTA"/>');
Ji.texto(Ki, Li + Pi * 0.36, String(Mi), Pi, { al: "C" });
}
function id(Ji, Ki, Li, Mi, Ni, Oi) {
var Pi = Ni.map(function (Ui) { return Math.max(L(E(Ui[0]), Oi), L(E(Ui[1]), Oi)) + Oi * 0.8; }), Qi = Pi.reduce(function (Ui, Vi) { return Ui + Vi; }, 0), Ri = Mi / Ni.length, Si = [Ki], Ti = Oi * 1.9;
if (Pi.some(function (Ui) { return Ui > Ri; })) Pi = Pi.map(function (Ui) { return Qi <= Mi ? Ui + (Mi - Qi) / Ni.length : Ui * Mi / Qi; }); else Pi = Pi.map(function () { return Ri; });
Pi.forEach(function (Ui) { Si.push(Si[Si.length - 1] + Ui); });
fb(Ji, [[Ki, Li], [Ki + Mi, Li], [Ki + Mi, Li + Ti], [Ki, Li + Ti]], cd.cab, "#8a9097", 0.13);
fb(Ji, [[Ki, Li + Ti], [Ki + Mi, Li + Ti], [Ki + Mi, Li + 2 * Ti], [Ki, Li + 2 * Ti]], "#ffffff", "#8a9097", 0.13);
Ni.forEach(function (Ui, Vi) {
if (Vi) Ji.add('<line x1="' + G(Si[Vi]) + '" y1="' + G(Li) + '" x2="' + G(Si[Vi]) + '" y2="' + G(Li + 2 * Ti) + '" stroke="#8a9097" stroke-width="0.13" data-cam="HID-TITULO"/>');
Ji.texto((Si[Vi] + Si[Vi + 1]) / 2, Li + Ti * 0.68, Ui[0], Oi, { al: "C" }); Ji.texto((Si[Vi] + Si[Vi + 1]) / 2, Li + Ti * 1.68, String(Ui[1]), Oi, { al: "C" });
});
return Li + 2 * Ti;
}
function jd(Ji, Ki, Li, Mi, Ni, Oi, Pi, Qi, Ri) {
Pi.forEach(function (Si) { Ki.AP.quebrar(Si, Qi, Ni).forEach(function (Ti) { if (Mi + Qi <= Oi) Ji.texto(Li, Mi + Qi, Ti, Qi, Ri ? { cor: Ri } : {}); Mi += Qi * b.notaLinha; }); Mi += b.notaEntre * 0.6; });
return Mi;
}
function kd(Ji, Ki) {
return D(Ji.modelo && Ji.modelo.estado && Ji.modelo.estado.instalacoes && Ji.modelo.estado.instalacoes.pecas).filter(function (Li) { return Li && Li.peca === "caixa_inspecao" && (Li.tipoCaixa === "tigre") === !!Ki; })
.sort(function (Li, Mi) { return E(Li.nome).localeCompare(E(Mi.nome)); });
}
function ld(Ji, Ki, Li) { return D(Ji.modelo && Ji.modelo.estado && Ji.modelo.estado.familias).filter(function (Mi) { return Mi && Mi.famId === Ki && Li.test(E(Mi.tipoId)); }); }
function md(Ji) { return ld(Ji, "hid-caixa-gordura", /^t-tigre-100019323/); }
function nd(Ji, Ki, Li, Mi, Ni, Oi, Pi) {
var Qi = Oi - Mi, Ri = Math.min(Qi * 0.34, Ni * 0.52);
if (!dd(Ji, "tigre-gordura-foto", Li, Mi, Ni * 0.38, Ri)) return false;
dd(Ji, "tigre-gordura-cotas", Li + Ni * 0.4, Mi, Ni * 0.6, Ri);
var Si = id(Ji, Li, Mi + Ri + cd.folga, Ni, [["C", 55], ["D", 295], ["DN1", 50], ["DN2", 75], ["DN3", 100], ["E", 392], ["H", 449]], Pi) + Pi * 1.2;
Ji.texto(Li, Si + Pi * 0.4, "Cotas em mm. DN1 e DN2: entradas. DN3: saída.", Pi * 0.9, { cor: cd.cinza }); Si += Pi * 1.8;
var Ti = Ni * 0.3, Ui = dd(Ji, "tigre-gordura-partes", Li, Si, Ti, Math.min(Oi - Si - Pi * 3, Ti * 1.8)), Vi = Ui ? Li + Ti + 4 : Li, Wi = Ni - (Vi - Li);
var Xi = ["Corpo de PVC cinza, tampa de ABS preta. Retém até 18 litros de gordura e atende 1 cozinha residencial. Esgoto até 45 °C.",
"Entradas: 2 de DN 50 e 1 de DN 75, recortadas com serra copo só nas que forem usadas. Saída DN 100.",
"Assentar sobre camada de areia bem compactada e compactar bem o reaterro em volta.",
"Encaixar a tampa no porta-tampa antes de concretar ao redor.",
"Prolongador DN 300: 17 cm úteis, cortado de 1 em 1 cm. Profundidade final de até 1,00 m.",
"Tampa reforçada de 348 × 348 mm, porta-tampa de 388 mm: até 500 kg (veículo leve).",
"Limpeza: retirar o cesto pela alça e lavar com água e sabão neutro."];
var Yi = md(Ki).map(function ($i, aj) { return E($i.inst && $i.inst.Nome) || "CG-" + (aj + 1); });
if (Yi.length) Xi.unshift("No projeto: " + Yi.join(", ") + ".");
var Zi = jd(Ji, Ki, Vi, Si, Wi, Oi - Pi * 2, Xi, Pi), _i = Math.max(Zi, Ui ? Ui.y + Ui.h : 0) + Pi * 0.6;
jd(Ji, Ki, Li, Math.min(_i, Oi - Pi * 1.4), Ni, Oi + Pi, ["Fonte: ficha técnica Tigre, Caixas de Gordura, nov/2018, p. 1 a 4. Código 100019323."], Pi * 0.9, cd.cinza);
return true;
}
function od(Ji, Ki, Li) {
if (Xe && Xe._cit && Xe._cit.w === Li && Xe._cit.hTexto === Ki) return Xe._cit;
var Mi = tf(), Ni = d("HidCI", "./hidcigeo.js"), Oi = kd(Ji, true); if (!Mi || !Ni || !Oi.length) return null;
var Pi = null; try { Pi = Mi.caixaTigre(Ji, Oi, uf(Ji), { w: Li, h: Ki }); } catch (Yi) { Pi = null; } if (!Pi) return null;
var Qi = Oi.map(function (Yi) { var Zi = Ni.composicao(F(Yi.prof, 0), "tigre"), _i = Zi ? Zi.prolongadores : []; return [E(Yi.nome || Yi.id), J(F(Yi.prof, 0), 2), _i.length ? _i.map(function ($i) { return J($i.comprimento_mm, 0); }).join(" + ") : "-", J(F(Yi.y, 0) - F(Yi.prof, 0), 2)]; });
var Ri = Pi.ficha, Si = ["Assentar sobre camada de areia bem compactada e compactar o reaterro em volta. Encaixar a tampa antes de concretar ao redor.",
"Prolongador DN 300: 17 cm úteis, cortado de 1 em 1 cm. Profundidade final de até 1,00 m.",
"Usada onde passa um tubo só. Onde a rede enterrada liga dois ou mais tubos, a NBR 8160 pede caixa de 0,60 m."], Ti = "Peças e medidas: ficha Tigre, caixa de inspeção DN 100 (" + Ri.corpo.codigo + ").";
var Ui = Li * 0.4, Vi = Li - Ui - 6, Wi = Ki * 0.5; Si.concat([Ti]).forEach(function (Yi) { Wi += Ji.AP.quebrar(Yi, Ki, Vi).length * Ki * b.notaLinha + b.notaEntre * 0.6; });
var Xi = { w: Li, hTexto: Ki, d: Pi, ls: Qi, notas: Si, fonte: Ti, wTab: Ui, wNot: Vi, h: Pi.h + 3 + Math.max(Wi, (Qi.length + 1) * Ki * 1.95) };
if (Xe) Xe._cit = Xi; return Xi;
}
function pd(Ji, Ki, Li, Mi, Ni, Oi, Pi) {
var Qi = od(Ki, Pi, Math.min(Ni, b.detalhe.largReal)); if (!Qi) return false;
var Ri = Li + Math.max(0, (Ni - Qi.d.w) / 2); Qi.d.desenhar(Ji, Ri, Mi); var Si = Mi + Qi.d.h + 3;
tf().tabela(Ji, Ri, Si, Qi.wTab, ["CAIXA", "PROF. (m)", "PROLONGADOR (mm)", "NÍVEL DO FUNDO (m)"], Qi.ls, Pi, Ki.AP.largTexto);
var Ti = jd(Ji, Ki, Ri + Qi.wTab + 6, Si, Qi.wNot, Oi + Pi, Qi.notas, Pi); jd(Ji, Ki, Ri + Qi.wTab + 6, Ti, Qi.wNot, Oi + Pi, [Qi.fonte], Pi, cd.cinza);
return true;
}
function qd(Ji, Ki) {
var Li = o(); if (!Li) return []; var Mi = E(Ji.dn).replace(/\s/g, "").toLowerCase(), Ni = D(Li.porTipo("caixa_sifonada")).filter(function (Qi) { var Ri = E(Qi.descricao).match(/SIFONADA\D*(\d+)\s*X\s*(\d+)\s*X\s*(?:DN\s*)?(\d+)/i); return Ri && Ri[1] + "x" + Ri[2] + "x" + Ri[3] === Mi; });
var Oi = Ji.deFamilia && /-(\d{5,})-/.exec(E(Ji.deFamilia.tipoId)); if (Oi) return Ni.filter(function (Qi) { return E(Qi.codigo) === Oi[1]; });
var Pi = E(D(Ki).join(" ")).toLowerCase(); return Ni.filter(function (Qi) { var Ri = E(Qi.fabricante).toLowerCase().split(/[\s-]/)[0]; return Ri && Pi.indexOf(Ri) >= 0; });
}
function rd(Ji, Ki, Li, Mi) {
var Ni = tf(); if (!Ni || !Ni.caixaSifonada) return null;
var Oi = null; try { Oi = Ni.caixaSifonada(Ji, uf(Ji), { w: Li, h: Ki, hMax: Mi - Ki * 14 }); } catch (Ri) { Oi = null; } if (!Oi) return null;
var Pi = qd(Oi.peca, Oi.fontes), Qi = Pi.map(function (Ri) { return [E(Ri.codigo), E(Ri.descricao).replace(/(\d+ x \d+ x \d+) \1/i, "$1"), E(Ri.fabricante), E((Ri.fonte || {}).pagina)]; });
return { d: Oi, ls: Qi };
}
function sd(Ji, Ki, Li, Mi, Ni, Oi, Pi, Qi) {
var Ri = Mi + Math.max(0, (Oi - Li.d.w) / 2); Li.d.desenhar(Ji, Ri, Ni); var Si = Ni + Li.d.h + 2;
if (Li.ls.length) Si = tf().tabela(Ji, Mi, Si, Oi, ["CÓDIGO", "DESCRIÇÃO", "FABRICANTE", "PÁG."], Li.ls, Qi, Ki.AP.largTexto);
jd(Ji, Ki, Mi, Si + Qi * 0.4, Oi, Pi + Qi, [Li.ls.length ? "Cotas do corpo: ficha do fabricante (a conferir na compra)." : "Produto a definir: o modelo não diz a marca desta caixa e nenhum catálogo carregado tem a bitola."], Qi, cd.cinza);
}
function td(Ji, Ki, Li, Mi, Ni, Oi, Pi) {
var Qi = d("HidCI", "./hidcigeo.js"), Ri = kd(Ki, false), Si = Ri.slice().sort(function (sj, tj) { return F(tj.prof, 0) - F(sj.prof, 0); })[0] || {}, Ti = Qi && Qi.escolher ? Qi.escolher(Si.tipoCaixa || "alvenaria", 0, Si.tampa) : null, Ui = Ti && Ti.desenho;
if (!Ui || Si.tipoCaixa === "pvc300") return false;
var Vi = Si.tipoCaixa === "premoldado", Wi = F(Ti.lado, 0.6), Xi = F(Si.prof, 0.6), Yi = Ui.parede_m, Zi = Ui.fundo_m, _i = Ui.tampa_m, $i = Oi - Mi, aj = Math.min($i * 0.42, Ni * 0.6);
var bj = Vi ? null : dd(Ji, "alvenaria-foto", Li, Mi, Ni * 0.42, aj), cj = bj ? Li + Ni * 0.46 : Li + Ni * 0.14, dj = Ni * 0.54;
var ej = Math.min((dj - 26) / (Wi + 2 * Yi), (aj - 14) / (Xi + Zi)), fj = cj + 8, gj = Mi + 7;
function hj(sj) { return fj + (sj + Yi) * ej; } function ij(sj) { return gj + sj * ej; }
var jj = Vi ? Mc.concreto : Mc.tijolo, kj = 0.055 * ej, lj = ij(Xi - 0.12);
Oc(Ji, hj(-Yi) - 7, hj(-Yi), ij(0)); Oc(Ji, hj(Wi + Yi), hj(Wi + Yi) + 5, ij(0));
Nc(Ji, hj(-Yi), ij(_i), Yi * ej, (Xi - _i) * ej, jj); Nc(Ji, hj(Wi), ij(_i), Yi * ej, (Xi - _i) * ej, jj);
Nc(Ji, hj(-Yi) - 1, ij(Xi), (Wi + 2 * Yi) * ej + 2, Zi * ej, Mc.concreto);
fb(Ji, [[hj(0), ij(Xi)], [hj(0), lj - kj * 0.6], [hj(Wi * 0.3), lj + kj], [hj(Wi * 0.7), lj + kj * 1.1], [hj(Wi), lj - kj * 0.5], [hj(Wi), ij(Xi)]], "#d5d8dc", "#555", 0.18);
Nc(Ji, hj(-Yi), ij(0), (Wi + 2 * Yi) * ej, _i * ej, Mc.concreto);
Ji.poli([[hj(Wi * 0.4), ij(0)], [hj(Wi * 0.4), ij(0) - 1.4], [hj(Wi * 0.6), ij(0) - 1.4], [hj(Wi * 0.6), ij(0)]], "HID-SIMBOLO", false);
var mj = Qc(Ji, "HID-ES-TUBO"); Pc(Ji, hj(-Yi) - 6, hj(0) + 0.6, lj - kj * 0.4, kj, mj); Pc(Ji, hj(Wi) - 0.6, hj(Wi + Yi) + 5, lj + kj * 0.4, kj, mj);
fd(Ji, hj(0), hj(Wi), ij(Xi + Zi) + 4, J(Wi, 2), Pi); fd(Ji, hj(-Yi), hj(0), ij(Xi + Zi) + 4, J(Yi, 2), Pi); fd(Ji, hj(Wi), hj(Wi + Yi), ij(Xi + Zi) + 4, J(Yi, 2), Pi); gd(Ji, hj(Wi + Yi) + 7, ij(0), ij(Xi), Ri.length > 1 ? "h" : J(Xi, 2), Pi);
var nj = [["Tampa de " + (Si.tampa === "ferro" ? "ferro fundido" : "concreto armado") + ", removível e bem vedada", hj(Wi * 0.82), ij(_i * 0.5), hj(Wi * 0.82), ij(0) - 5],
["Alça de ferro redondo de 1/2\"", hj(Wi * 0.45), ij(0) - 1.2, hj(Wi * 0.45), ij(0) - 5],
[Vi ? "Parede de concreto pré-moldado" : "Parede de tijolo maciço de " + J(Yi, 2) + " m", hj(-Yi * 0.5), ij(Xi * 0.32), hj(-Yi) - 5, ij(Xi * 0.32)],
[Vi ? "Face interna lisa" : "Reboco interno liso e impermeável", hj(0) + 0.2, ij(Xi * 0.45), hj(Wi * 0.3), ij(Xi * 0.32)],
["Fundo de concreto de " + J(Zi, 2) + " m sobre solo compactado", hj(Wi * 0.5), ij(Xi + Zi * 0.5), hj(Wi * 0.72), ij(Xi * 0.68)],
["Canaleta (meia-cana) no sentido da saída", hj(Wi * 0.45), lj + kj, hj(Wi * 0.32), ij(Xi * 0.62)],
["Tubo de esgoto (DN na planta), a saída no fundo da canaleta", hj(Wi + Yi * 0.5), lj + kj * 0.4, hj(Wi * 0.72), ij(Xi * 0.36)]];
nj.forEach(function (sj, tj) { hd(Ji, sj[3], sj[4], tj + 1, sj[1], sj[2], Pi); });
var oj = Math.max(Mi + aj, ij(Xi + Zi) + 6) + cd.folga, pj = Ni / 2 - 2, qj = [oj, oj];
nj.forEach(function (sj, tj) { var uj = tj < 4 ? 0 : 1, vj = Li + uj * (pj + 4); Ji.add('<circle cx="' + G(vj + cd.bola) + '" cy="' + G(qj[uj] + cd.bola) + '" r="' + cd.bola + '" fill="#ffffff" stroke="' + cd.verm + '" stroke-width="0.25" data-cam="HID-COTA"/>'); Ji.texto(vj + cd.bola, qj[uj] + cd.bola + Pi * 0.36, String(tj + 1), Pi, { al: "C" });
qj[uj] = Math.max(qj[uj] + cd.bola * 2 + 1, jd(Ji, Ki, vj + cd.bola * 2 + 1.5, qj[uj] + 0.6, pj - cd.bola * 2 - 2, Oi, [sj[0]], Pi) + 0.6); });
var rj = Math.max(qj[0], qj[1]) + Pi * 0.8;
Ji.texto(Li, rj + Pi, Ri.length > 1 ? "CAIXAS DO PROJETO (h = profundidade)" : "CAIXA DO PROJETO", Pi, { peso: 0.16 }); rj += Pi * 2;
jd(Ji, Ki, Li, rj, Ni, Oi, Ri.map(function (sj) { return E(sj.nome || sj.id) + ": " + J(Wi, 2) + " × " + J(Wi, 2) + " m por dentro, h = " + J(F(sj.prof, 0), 2) + " m."; }), Pi);
return true;
}
function ud(Ji, Ki) {
var Li = Ji && (Ji.redeTotal || Ji.rede), Mi = {}; D(Li && Li.pecas).forEach(function (Oi) { if (Oi.peca === "caixa_sifonada") Mi[E(Oi.dn).replace(/\s/g, "").toLowerCase()] = 1; });
var Ni = Ki.filter(function (Oi) { var Pi = E(Oi.descricao).match(/SIFONADA\D*(\d+)\s*X\s*(\d+)\s*X\s*(?:DN\s*)?(\d+)/i); return !Pi || Mi[Pi[1] + "x" + Pi[2] + "x" + Pi[3]]; });
return Ni.length ? Ni : Ki;
}
function vd(Ji, Ki) { var Li = o(); return Li ? ud(Ki, D(Ji).reduce(function (Mi, Ni) { return Mi.concat(D(Li.porTipo(Ni))); }, [])).slice(0, b.catMax) : []; }
function wd(Ji, Ki) {
var Li = vd(Ki, Ji);
if (!Li.length || !Li.every(function (Mi) { return /amanco/i.test(E(Mi.fabricante)); })) return null;
if (ld(Ji, "hid-caixa-sifonada", /tigre/i).length) return null;
return Sd && Sd["fig:amanco-sifonada-foto"] && Sd["fig:amanco-sifonada-corte"] ? Li : null;
}
function xd(Ji, Ki, Li, Mi, Ni, Oi, Pi, Qi) {
var Ri = wd(Ki, Qi); if (!Ri) return false;
var Si = Oi - Mi, Ti = Math.min(Si * 0.36, Ni * 0.62), Ui = Math.min(Si * 0.22, Ni * 0.45);
dd(Ji, "amanco-sifonada-corte", Li, Mi, Ni, Ti);
dd(Ji, "amanco-sifonada-foto", Li, Mi + Ti + cd.folga, Ni, Ui);
var Vi = Mi + Ti + Ui + cd.folga * 2, Wi = [];
Ri.forEach(function (cj) { Object.keys(cj.dim || {}).forEach(function (dj) { if (Wi.indexOf(dj) < 0) Wi.push(dj); }); });
var Xi = Ni * 0.17, Yi = Math.min(Ni * 0.12, (Ni * 0.42) / Math.max(1, Wi.length)), Zi = Ni - Xi - Yi * Wi.length, _i = Pi * 1.9;
function $i(cj, dj) {
var ej = Li, fj = [Xi, Zi].concat(Wi.map(function () { return Yi; }));
fb(Ji, [[Li, Vi], [Li + Ni, Vi], [Li + Ni, Vi + _i], [Li, Vi + _i]], dj, "#8a9097", 0.13);
cj.forEach(function (gj, hj) {
if (hj) Ji.add('<line x1="' + G(ej) + '" y1="' + G(Vi) + '" x2="' + G(ej) + '" y2="' + G(Vi + _i) + '" stroke="#8a9097" stroke-width="0.13" data-cam="HID-TITULO"/>');
var ij = E(gj), jj = Pi; if (hj === 1) { while (ij.length > 4 && L(ij, jj) > fj[hj] - 2) ij = ij.slice(0, -1); }
Ji.texto(ej + (hj === 1 ? 1 : fj[hj] / 2), Vi + _i * 0.68, ij, jj, { al: hj === 1 ? "E" : "C" }); ej += fj[hj];
});
Vi += _i;
}
$i(["CÓDIGO", "DESCRIÇÃO"].concat(Wi), cd.cab);
Ri.forEach(function (cj) { $i([cj.codigo, E(cj.descricao).replace(/^CORPO\s+/i, "")].concat(Wi.map(function (dj) { return cj.dim && cj.dim[dj] != null ? String(cj.dim[dj]) : "-"; })), "#ffffff"); });
Ji.texto(Li, Vi + Pi * 1.3, "Medidas em mm, com as letras do desenho.", Pi * 0.9, { cor: cd.cinza }); Vi += Pi * 2.4;
var aj = Ri[0].fonte || {};
var bj = jd(Ji, Ki, Li, Vi, Ni, Oi - Pi * 2, ["Grelha e porta-grelha no nível do piso acabado.", "Entradas DN 40 (lavatório, ralo do box) acima do fecho hídrico.", "Fecho hídrico >= 50 mm (NBR 8160).", "Saída no DN da planta, com declividade igual ou maior que a mínima do DN."], Pi);
jd(Ji, Ki, Li, Math.min(bj + Pi * 0.4, Oi - Pi * 1.4), Ni, Oi + Pi, ["Fonte: Amanco Wavin, figuras e medidas da ficha do fabricante" + (aj.pagina ? ", p. " + aj.pagina : "") + "."], Pi * 0.9, cd.cinza);
return true;
}
var yd = [["registro_gaveta", "REGISTRO DE GAVETA", "RG", "bruto"], ["registro_pressao", "REGISTRO DE PRESSÃO", "RP", "acabamento"], ["registro_esfera", "REGISTRO DE ESFERA", "RE", "soldavel"]];
function zd(Ji) {
var Ki = D(Ji.rede && Ji.rede.acessorios);
if (!Ki.length) Ki = D(Ji.modelo && Ji.modelo.estado && Ji.modelo.estado.instalacoes && Ji.modelo.estado.instalacoes.acessorios);
var Li = [];
yd.forEach(function (Mi) {
var Ni = Ki.filter(function (Ti) { return Ti && Ti.acessorio === Mi[0]; });
if (!Ni.length) return;
var Oi = {}; Ni.forEach(function (Ti) { var Ui = E(Ti.variante) || Mi[3]; (Oi[Ui] = Oi[Ui] || []).push(Ti); });
var Pi = Object.keys(Oi).sort(function (Ti, Ui) { return Oi[Ui].length - Oi[Ti].length || Ti.localeCompare(Ui); })[0];
var Qi = {}; Ni.forEach(function (Ti) { if (Ti.dn) Qi[Ti.dn] = (Qi[Ti.dn] || 0) + 1; });
var Ri = Object.keys(Qi).map(Number).sort(function (Ti, Ui) { return Ti - Ui; });
var Si = Ri.slice().sort(function (Ti, Ui) { return Qi[Ui] - Qi[Ti] || Ti - Ui; })[0];
Li.push({ tipo: Mi[0], nome: Mi[1], sigla: Mi[2], variante: Pi, material: Oi[Pi][0].material, dn: Si, dns: Ri, porDn: Qi, qtd: Ni.length });
});
if (!Li.length) Li = yd.map(function (Mi) { return { tipo: Mi[0], nome: Mi[1], sigla: Mi[2], variante: Mi[3], dns: [], porDn: {}, qtd: 0 }; });
return Li;
}
function Ad(Ji, Ki, Li, Mi, Ni, Oi, Pi) {
var Qi = d("HidFotos", "./hidfotos.js"), Ri = zd(Ki), Si = (Oi - Mi) / Math.max(Ri.length, 1), Ti = Li, Ui = Ni;
var Vi = Ri.length > 1 ? Ni / Ri.length >= b.detalhe.regCol : Ni >= b.detalhe.regCol * 1.4, Wi = Vi ? Math.min(Ni / Ri.length, b.detalhe.regCol * 1.7) : Ni; if (Vi) Si = Oi - Mi;
var Xi = Vi || Si >= b.detalhe.regAlt;
var Yi = Mi;
Ri.forEach(function (Zi, _i) {
if (Vi) { Li = Ti + _i * Wi; Ni = Wi - 6; }
var $i = Vi ? Mi : Yi, aj = Qi && Qi.daPeca ? Qi.daPeca({ tipo: Zi.tipo, variante: Zi.variante, material: Zi.material, dn: Zi.dn || 25 }) : null;
Ji.texto(Li, $i + Pi * 1.3, Zi.nome + (Zi.dn ? " DN " + Zi.dn : "") + " (" + Zi.sigla + ")", Pi * 1.25, { peso: 0.2 });
var bj = $i + Pi * 2.4, cj = !!(aj && aj.cotas), dj = Math.max(14, Si - Pi * 2.4 - (cj ? Pi * 3.8 + 1 : 0) - Pi * 2.6), ej = Li, fj = bj, gj = 0;
if (Xi) dj = Math.min(dj - Pi * 11, Ni * (Vi ? 0.62 : 0.5)); else dj = Math.min(dj, Ni * 0.34);
if (aj && Xi) { var hj = E(aj.foto).replace(/^img\//, "").replace(/\.jpg$/, ""); var ij = dd(Ji, hj, Li, bj, Ni * 0.38, dj), jj = dd(Ji, hj + "-d", Li + Ni * 0.42, bj, Ni * 0.56, dj); if (ij || jj) fj = bj + dj + Pi * 0.8; }
else if (aj) {
var kj = E(aj.foto).replace(/^img\//, "").replace(/\.jpg$/, "");
var lj = dd(Ji, kj, Li, bj, Ni * 0.2, dj), mj = dd(Ji, kj + "-d", Li + Ni * 0.21, bj, Ni * 0.3, dj);
if (lj || mj) ej = Li + Ni * 0.53;
}
var nj = [];
if (aj) nj = [aj.titulo].concat(aj.dados.slice(0, 3));
if (Zi.qtd) nj.push("No projeto: " + Zi.qtd + " un" + (Zi.dns.length ? " (" + Zi.dns.map(function (qj) { return Zi.porDn[qj] + " x DN " + qj; }).join(", ") + ")" : "") + ".");
gj = jd(Ji, Ki, ej, fj, Li + Ni - ej, Xi ? $i + Si : bj + dj, nj, Pi);
var oj = Xi ? gj + Pi * 0.8 : bj + dj + 1;
if (cj) {
var pj = []; aj.cab.forEach(function (qj, rj) { if (aj.cotas[rj] != null && aj.cotas[rj] !== "") pj.push([qj, aj.cotas[rj]]); });
if (pj.length) oj = id(Ji, Li, oj, Ni, pj, Math.min(Pi, 2.1));
}
if (aj) Ji.texto(Li, oj + Pi * 1.2, "Fonte: " + Qi.origem(aj) + (aj.codigo ? ", código " + aj.codigo : "") + ". Medidas em mm.", Pi * 0.86, { cor: cd.cinza });
Yi = Math.max(aj ? oj + Pi * 1.2 : gj, bj + dj) + Pi * 3;
});
return true;
}
function Bd(Ji) { var Ki = d("HidFamilias", "./hidfamilias.js"), Li = null; try { Li = Ki && Ki.porId ? Ki.porId(Ji.famId) : null; } catch (Ni) { Li = null; } var Mi = D(Li && Li.tipos).filter(function (Ni) { return Ni.id === Ji.tipoId; })[0]; return E(Mi && Mi.nome); }
function Cd(Ji, Ki, Li, Mi) {
var Ni = tf(); if (!Ni || !Ni.kitBacia) return null; var Oi = uf(Ji);
try { return Ni.kitBacia(Ji, Oi, { w: Ki, hMax: Li, h: Mi, avisos: Ji.avisos }); } catch (Pi) { Ji.avisos.push("Kit da bacia com válvula: " + (Pi && Pi.message || Pi)); return null; }
}
function Dd(Ji, Ki, Li, Mi, Ni, Oi, Pi, Qi) {
var Ri = D(Ki.modelo.estado.familias), Si = Ri.filter(function (Vi) { return Vi.id === Li.valvula; })[0], Ti = Ri.filter(function (Vi) { return Vi.id === Li.bacia; })[0], Ui = [];
[["Válvula: ", Si], ["Bacia: ", Ti]].forEach(function (Vi) { var Wi = Vi[1] ? Bd(Vi[1]) : ""; if (Wi) Ui.push(Vi[0] + Wi + "."); });
Ui.push("Alturas medidas do piso acabado, como no modelo. Conferir com a ficha do metal e da louça comprados antes de fechar a parede.");
jd(Ji, Ki, Mi, Ni, Oi, Pi, Ui, Qi);
}
var Ed = [
{ id: "kit", titulo: "KIT DA BACIA COM VÁLVULA (vista)", cat: ["valvula_descarga"] },
{ id: "cs", titulo: "CAIXA SIFONADA (corte)", cat: ["caixa_sifonada"] },
{ id: "cit", titulo: "CAIXA DE INSPEÇÃO TIGRE DN 100", cat: ["caixa_inspecao"] },
{ id: "ci", titulo: "CAIXA DE INSPEÇÃO (corte)", cat: ["caixa_inspecao"] },
{ id: "cg", titulo: "CAIXA DE GORDURA (corte)", cat: ["caixa_gordura"] },
{ id: "reg", titulo: "REGISTROS (gaveta, pressão, esfera)", cat: [] },
{ id: "bar", titulo: "BARRILETE (esquema)", cat: [] },
{ id: "res", titulo: "RESERVATÓRIO (corte)", cat: ["reservatorio_caixa_dagua"] },
{ id: "calha", titulo: "CALHA EMBUTIDA E LADRÃO (corte)", cat: [] },
{ id: "hm", titulo: "HIDRÔMETRO E ABRIGO (vistas da peça)", cat: [] }
];
function Fd(Ji) {
var Ki = Ji && Ji.sistemas && Ji.sistemas.agua_fria, Li = D(Ki && Ki.pontos).some(function (Pi) { return /valvula/.test(E(Pi.aparelho)) && /bacia|mictorio/.test(E(Pi.aparelho)); });
var Mi = D(Ji && Ji.sistemas && Ji.sistemas.pluvial && Ji.sistemas.pluvial.calhas).some(function (Pi) { return Pi && Pi.bocal; });
var Ni = Xe, Oi = function (Pi) { return !!Ni && Object.keys(Ni.fam).some(function (Qi) { return Pi.test(Qi); }); };
return Ed.filter(function (Pi) {
if (Pi.id === "kit" && !Li) return false; if (Pi.id === "calha" && !Mi) return false;
if (Pi.id === "hm") return !!Ni && Oi(/^hid-hidrometro$/);
if (Pi.id === "cit") return !!Ni && !!Ni.citReal;
if (Pi.id === "reg") return !!Ni && yd.some(function (Qi) { return !!Ni.acess[Qi[0]]; });
if (!Ni) return true;
if (Pi.id === "cs") return !!Ni.pecas.caixa_sifonada || Oi(/caixa-sifonada/); if (Pi.id === "ci") return !!Ni.cxOutra || Oi(/caixa-inspecao/);
if (Pi.id === "cg") return !!Ni.pecas.caixa_gordura || Oi(/caixa-gordura/);
if (Pi.id === "res" || Pi.id === "bar") return false;
return true;
});
}
function Gd(Ji, Ki) {
var Li = Fd(Ki), Mi = Ji.area; Li = Li.filter(function (ej) { return ej.id !== "reg"; }).concat(Li.filter(function (ej) { return ej.id === "reg"; }));
var Ni = b.detalhe, Oi = Math.max(1, Math.min(Ni.colunas, Math.floor(Mi.w / 110))), Pi = Math.max(1, Math.min(Ni.linhas, Math.floor((Mi.h - b.titulo) / 120))), Qi = (Mi.w - 8) / Oi, Ri = Mi.h - 4, Si = Ri / Pi;
var Ti = Li.filter(function (ej) { return ej.id === "cit"; })[0], Ui = 0, Vi = Xe && Xe.citReal ? Xe.citReal.h + b.titulo : 0, Wi = false, Xi = [], Yi = Li.slice();
if (Ti) { for (var Zi = 1; Zi <= Oi && !Ui; Zi++) if (Zi * Qi >= Xe.citReal.w) Ui = Zi; if (!Ui || Vi > Ri) { Wi = true; Ui = 0; } Yi = Li.filter(function (ej) { return ej !== Ti; }); }
var _i = Qi < Ni.hmMin[0] || Si < Ni.hmMin[1] ? Li.filter(function (ej) { return ej.id === "hm"; })[0] : null;
if (_i) { Yi = Yi.filter(function (ej) { return ej !== _i; }); Li = Li.filter(function (ej) { return ej !== _i; }); }
if (Ui) {
var $i = [{ pn: Ti, x: 0, y: 0, w: Ui * Qi, h: Vi }], aj = Ri - Vi, bj;
for (bj = Ui; bj < Oi && Yi.length; bj++) $i.push({ pn: Yi.shift(), x: bj * Qi, y: 0, w: Qi, h: Vi });
var cj = Math.min(Math.ceil(Yi.length / Oi), Math.floor(aj / Ni.linhaMin));
for (bj = 0; bj < cj * Oi && Yi.length; bj++) $i.push({ pn: Yi.shift(), x: (bj % Oi) * Qi, y: Vi + Math.floor(bj / Oi) * aj / cj, w: Qi, h: aj / cj });
Xi.push($i);
}
for (var dj = 0; dj < Yi.length; dj += Oi * Pi) Xi.push(Yi.slice(dj, dj + Oi * Pi).map(function (ej, fj) { return { pn: ej, x: (fj % Oi) * Qi, y: Math.floor(fj / Oi) * Si, w: Qi, h: Si }; }));
Xi.forEach(function (ej) { var fj = ej[ej.length - 1]; if (fj && fj.pn.id === "reg") fj.w = Oi * Qi - fj.x; });
if (_i) Xi.push([{ pn: _i, x: 0, y: 0, w: Oi * Qi, h: Ri }]);
return { col: Oi, lin: Pi, cw: Qi, ch: Si, porFolha: Oi * Pi, paginas: Xi, folhas: Wi ? Xi.length + 1 : Xi.length, semLugar: Wi };
}
function Hd(Ji) {
var Ki = Ji.D, Li = Ji.geo.area, Mi = Ki.E.T, Ni = Ji.cabecalho ? b.titulo : 0, Oi = { area: { x: Li.x, y: Li.y + Ni, w: Li.w, h: Li.h - Ni } }, Pi = Ji.so ? null : Gd(Oi, Ji.r), Qi = 0, Ri = Dc(Ji.modelo);
var Si = Ji.so ? [{ pn: Ed.filter(function (Wi) { return Wi.id === Ji.so; })[0], x: 0, y: 0, w: Li.w - 8, h: Li.h - 4 - Ni }] : D(Pi.paginas[Ji.parte || 0]); if (Pi) for (var Ti = 0; Ti < (Ji.parte || 0); Ti++) Qi += Pi.paginas[Ti].length;
var Ui = Mi.nota;
if (Ni) W(Ki, Li.x + 4, Li.y + 2, "DETALHES TÍPICOS", false);
var Vi = []; Object.keys(Ji.colunas || {}).forEach(function (Wi) { var Xi = Ji.colunas[Wi].nome; if (Ji.colunas[Wi].coluna && Vi.indexOf(Xi) < 0) Vi.push(Xi); });
Si.forEach(function (Wi, Xi) {
var Yi = Wi.pn, Zi = Wi.w, _i = Wi.h, $i = Li.x + 4 + Wi.x, aj = Li.y + 2 + Ni + Wi.y, bj = $i + 2, cj = aj + 20, dj = Zi * 0.5, ej = _i * 0.55;
if (Yi.id === "cit" && Ji.citFora) { Ji.citFora.push({ px: $i, py: aj, cw: Zi, ch: _i, h: Ui, num: Qi + Xi + 1 }); return; }
var fj = Yi.id === "cg" && md(Ji).length > 0, gj = Yi.id === "ci" && Gc(Ji).length > 0;
var hj = Yi.id === "cs" ? rd(Ji, Ui, Zi - 9, _i - 24) : null;
var ij = !hj && Yi.id === "cs" && !!wd(Ji, Yi.cat), jj = Yi.id === "kit" ? Cd(Ji, Zi - 9, _i - 21 - Ui * 8, Ui) : null;
var kj = fj ? "CAIXA DE GORDURA TIGRE DN 100" : gj ? "CAIXA DE INSPEÇÃO DE " + (kd(Ji, false).every(function (zj) { return zj.tipoCaixa === "premoldado"; }) ? "CONCRETO PRÉ-MOLDADO" : "ALVENARIA") : ij ? "CAIXA SIFONADA" : jj ? "BACIA COM VÁLVULA (corte)" : Yi.titulo;
var lj = Ki._tituloK, mj = Ki._tituloMaxW; Ki._tituloK = 0.62; Ki._tituloMaxW = Zi - 8;
W(Ki, $i + 2, aj + 2, kj, hj ? "ESC " + hj.d.escala : Yi.id === "cit" ? "ESC 1:5" : jj ? jj.escala : Yi.id === "hm" && Wc(Ji.modelo).length ? "ESCALAS INDICADAS" : ij || fj || Yi.id === "reg" ? "SEM ESCALA" : "ESQUEMÁTICO - SEM ESCALA", Qi + Xi + 1); Ki._tituloK = lj; Ki._tituloMaxW = mj;
if (hj) { sd(Ki, Ji, hj, $i + 2, aj + 20, Zi - 9, aj + _i - 4, Ui); return; }
if (ij && xd(Ki, Ji, $i + 2, aj + 20, Zi - 9, aj + _i - 4, Ui, Yi.cat)) return;
if (jj) { jj.desenhar(Ki, $i + 2, aj + 21); Dd(Ki, Ji, jj, $i + 2, aj + 21 + jj.h + Ui * 1.6, Zi - 9, aj + _i - 3, Ui); return; }
if (Yi.id === "reg") { Ad(Ki, Ji, $i + 2, aj + 18, Zi - 9, aj + _i - 3, Mi.minimo); return; }
var nj = fj ? nd : gj ? td : null;
if (Yi.id === "cit" && pd(Ki, Ji, $i, aj + b.titulo - 4, Zi, aj + _i, Ui)) return;
if (nj && nj(Ki, Ji, $i + 2, aj + 20, Zi - 9, aj + _i - 4, Ui)) return;
var oj = { cs: "fam-caixa-sifonada", ci: "fam-caixa-inspecao", cg: "fam-caixa-gordura", res: "fam-caixa-dagua", bar: "fam-caixa-dagua" }, pj = Math.min(_i * 0.34, Zi * 0.32), qj = aj + _i - pj - Ui * 2.5;
function rj(zj) {
if (!oj[Yi.id]) return;
if (zj > qj) { pj = aj + _i - Ui * 2.5 - zj; qj = zj; }
if (pj >= b.detalhe.fotoMin && Td(Ki, oj[Yi.id], $i + Zi - pj - 3, qj, pj)) Ki.texto($i + Zi - 3, qj + pj + Ui * 1.2, "PEÇA MODELADA (família do sistema, 3D)", Ui * 0.9, { al: "D", cor: "#6b7280" });
}
if (Yi.id === "bar" || Yi.id === "res") { dj = Zi * 0.56; ej = _i * 0.66; }
if (Yi.id === "hm") { dj = Zi * 0.6; ej = _i * 0.62; }
var sj = { x: bj, y: cj, w: dj, h: ej }, tj;
if (Yi.id === "hm") tj = Zc(Ki, sj, Wc(Ji.modelo)[0] || { nome: "HM-01", av: { valores: {}, solidos: [] } }, Ui);
else if (Yi.id === "kit") tj = Kc(Ki, sj);
else if (Yi.id === "cs") tj = Rc(Ki, sj);
else if (Yi.id === "ci") {
var uj = D(Ji.modelo && Ji.modelo.estado && Ji.modelo.estado.instalacoes && Ji.modelo.estado.instalacoes.pecas).filter(function (zj) { return /inspecao/.test(E(zj.peca)); });
var vj = !uj.some(function (zj) { return /pvc|tigre|amanco/.test(JSON.stringify(zj).toLowerCase()); });
tj = Sc(Ki, sj, ["TAMPA DE CONCRETO (removível, com alças)", "ENTRADA", "SAÍDA", "FUNDO COM CALHA (meia-cana)", "LASTRO / LAJE DE FUNDO DE CONCRETO"], true, vj);
}
else if (Yi.id === "cg") {
var wj = D(Ji.modelo && Ji.modelo.estado && Ji.modelo.estado.familias).filter(function (zj) { return zj && zj.famId === "hid-caixa-gordura" && zj.inst && zj.inst.Tampa; })
.map(function (zj) { return String(zj.inst.Nome || "CG").split(" ")[0] + ": " + String(zj.inst.Tampa); });
tj = Sc(Ki, sj, [wj.length ? "TAMPA " + wj.join("; ") : "TAMPA", "ENTRADA (cozinha)", "SAÍDA (abaixo do nível da gordura)", "SEPTO / CESTO", "FUNDO"], true, false);
}
else if (Yi.id === "bar") tj = Vc(Ki, sj, Vi);
else if (Yi.id === "calha") tj = Lc(Ki, sj, Ji.r);
else if (Ri.length) tj = Tc(Ki, sj, Ri[0]);
else tj = Sc(Ki, sj, ["TAMPA", "ENTRADA COM BOIA", "SAÍDA (barrilete)", "NÍVEL DE OPERAÇÃO", "LIMPEZA"], false);
var xj = Fc(Ki, tj, bj + dj + Zi * 0.06, cj, cj + ej, Ui, $i + Zi - 3);
var yj = Math.max(cj + ej, xj) + Mi.nota * 2;
rj(xj);
if (tj.fonte) { Ji.AP.quebrar(tj.fonte, Ui, Zi - 6).forEach(function (zj, Aj) { Ki.texto($i + 2, yj + Aj * Ui * b.notaLinha, zj, Ui, {}); }); yj += Ui * b.notaLinha * 2 + b.notaEntre; }
if (Yi.id === "hm") $c(Ki, Ji, $i + 2, yj, Zi - 6, aj + _i - 2, Wc(Ji.modelo));
else if (Yi.id === "res" && Ri.length) Uc(Ki, Ji, $i + 2, yj, Zi - 6, aj + _i - 2, Ri);
else if (Yi.id === "ci" && Gc(Ji).length) Hc(Ki, Ji, $i + 2, yj, Zi - 6, aj + _i - 2, Gc(Ji));
else if (Yi.cat.length) Ic(Ki, Ji, $i + 2, yj, Zi - 6, Yi.cat, aj + _i - 2);
else if (Yi.id === "calha") Ki.texto($i + 2, yj + Ui, "Bocal, lâmina e ladrão de cada telhado: memorial de cálculo.", Ui, {});
else Ki.texto($i + 2, yj + Ui, "Registros e DN conforme o esquema vertical e a planta de água fria.", Ui, {});
});
Ji.prims.push({ linhas: [], simbolos: [], textos: [], trechos: [] });
return { escala: Si.some(function (Wi) { return Wi.pn.id === "cit" || (Wi.pn.id === "hm" && Wc(Ji.modelo).length) || (Wi.pn.id === "cs" && rd(Ji, Ui, Wi.w - 9, Wi.h - 24)); }) ? "INDICADA" : "SEM ESCALA" };
}
function Id(Ji) { return D(Ji).filter(function (Ki) { var Li = E(Ki && Ki.sistema); return Li === "" || Object.prototype.hasOwnProperty.call(O, Li); }); }
function Jd(Ji) { return !/^ra-clim-/.test(E(Ji && Ji.famId)) || /\breserva\b/i.test(E(Ji.comentarios) + " " + E(Ji.inst && (Ji.inst.Nome || Ji.inst.nome))); }
function Kd(Ji) {
var Ki = z(), Li = n(), Mi = Ji.modelo && Ji.modelo.estado, Ni = null;
try { if (Ki && Li && Mi) Ni = Ki.listaMaterial(Li.qto(Mi, Ji.modelo.avaliarFam), D(Mi.familias).filter(Jd)); } catch (Si) { Ni = null; }
if (!Ni) return null;
Ni = Id(Ni);
var Oi = {}, Pi = [], Qi = ["agua_fria", "agua_quente", "esgoto", "ventilacao", "pluvial", "incendio", "industrial", "gas", ""];
Ni.forEach(function (Si) {
var Ti = /^hid-[a-z0-9-]+$/.test(E(Si.descricao)) && d("HidFamilias", "./hidfamilias.js"), Ui = Ti && Ti.porId ? Ti.porId(E(Si.descricao)) : null;
if (Ui && Ui.nome) { var Vi = {}; for (var Wi in Si) if (Object.prototype.hasOwnProperty.call(Si, Wi)) Vi[Wi] = Si[Wi]; Vi.descricao = Ui.nome; Si = Vi; }
var Xi = E(Si.sistema) + "|" + E(Si.descricao) + "|" + E(Si.unidade);
if (!Oi[Xi]) { Oi[Xi] = { sistema: E(Si.sistema), descricao: E(Si.descricao), unidade: E(Si.unidade) || "un", icone: E(Si.icone) || (/transposi/i.test(E(Si.descricao)) ? "cx-curva-transposicao" : ""), quantidade: 0, catalogo: Si.catalogo || null, produto: E(Si.produto), produtoCodigo: E(Si.produtoCodigo), produtoFabricante: E(Si.produtoFabricante), material: Si.classe === "conexao" || Si.classe === "peca" ? E(Si.material) : "" }; Pi.push(Xi); }
if (typeof Si.quantidade === "number") Oi[Xi].quantidade += Si.quantidade;
});
if (A()) return A().ordenar(Pi.map(function (Si) { return Oi[Si]; }), Qi);
function Ri(Si) { return /^tubo-/.test(Si) ? 0 : /^cx-/.test(Si) ? 1 : /^ac-/.test(Si) ? 2 : /^pc-/.test(Si) ? 3 : 4; }
return Pi.map(function (Si) { return Oi[Si]; }).sort(function (Si, Ti) { var Ui = Qi.indexOf(Si.sistema), Vi = Qi.indexOf(Ti.sistema); return (Ui < 0 ? 99 : Ui) - (Vi < 0 ? 99 : Vi) || Ri(Si.icone) - Ri(Ti.icone) || (Si.descricao < Ti.descricao ? -1 : 1); });
}
function Ld(Ji, Ki, Li, Mi, Ni, Oi, Pi) {
var Qi = (Ji.E.camadas["HID-" + (O[Li] || "AF") + "-TUBO"] || {}).cor || "#000", Ri = Pi * 0.3, Si = Mi + Oi / 2, Ti = Ni + Pi / 2;
function Ui(Zi) { fb(Ji, Zi, "#ffffff", "#000", b.contornoTubo * 1.5); }
if (/^tubo-/.test(Ki)) { fb(Ji, [[Mi + 1, Ti - Ri / 2], [Mi + Oi - 1, Ti - Ri / 2], [Mi + Oi - 1, Ti + Ri / 2], [Mi + 1, Ti + Ri / 2]], Qi, "#000", b.contornoTubo); return; }
if (/joelho90/.test(Ki)) { Ui([[Mi + 1, Ti - Ri / 2], [Si + Ri / 2, Ti - Ri / 2], [Si + Ri / 2, Ni + Pi - 0.5], [Si - Ri / 2, Ni + Pi - 0.5], [Si - Ri / 2, Ti + Ri / 2], [Mi + 1, Ti + Ri / 2]]); return; }
if (/transposicao/.test(Ki)) { Ui([[Mi + 1, Ti - Ri / 2], [Si - Oi * 0.28, Ti - Ri / 2], [Si - Oi * 0.2, Ti - Pi * 0.34], [Si + Oi * 0.2, Ti - Pi * 0.34], [Si + Oi * 0.28, Ti - Ri / 2], [Mi + Oi - 1, Ti - Ri / 2], [Mi + Oi - 1, Ti + Ri / 2], [Si + Oi * 0.28 - Ri, Ti + Ri / 2], [Si + Oi * 0.2 - Ri * 0.6, Ti - Pi * 0.34 + Ri], [Si - Oi * 0.2 + Ri * 0.6, Ti - Pi * 0.34 + Ri], [Si - Oi * 0.28 + Ri, Ti + Ri / 2], [Mi + 1, Ti + Ri / 2]]); return; }
if (/joelho45|curva/.test(Ki)) { Ui([[Mi + 1, Ti - Ri / 2], [Si, Ti - Ri / 2], [Si + Pi * 0.35, Ni + Pi - 0.8], [Si + Pi * 0.35 - Ri, Ni + Pi - 0.3], [Si - Ri * 0.3, Ti + Ri / 2], [Mi + 1, Ti + Ri / 2]]); return; }
if (/juncao/.test(Ki)) { Ui([[Mi + 1, Ti - Ri / 2], [Mi + Oi - 1, Ti - Ri / 2], [Mi + Oi - 1, Ti + Ri / 2], [Si + Ri, Ti + Ri / 2], [Si + Ri * 2.2, Ni + Pi - 0.3], [Si + Ri * 1.2, Ni + Pi - 0.3], [Si, Ti + Ri / 2], [Mi + 1, Ti + Ri / 2]]); return; }
if (/-te/.test(Ki)) { Ui([[Mi + 1, Ti - Ri / 2], [Mi + Oi - 1, Ti - Ri / 2], [Mi + Oi - 1, Ti + Ri / 2], [Si + Ri / 2, Ti + Ri / 2], [Si + Ri / 2, Ni + Pi - 0.3], [Si - Ri / 2, Ni + Pi - 0.3], [Si - Ri / 2, Ti + Ri / 2], [Mi + 1, Ti + Ri / 2]]); return; }
if (/reducao|bucha/.test(Ki)) { Ui([[Mi + 1.5, Ti - Ri * 0.8], [Si, Ti - Ri * 0.8], [Mi + Oi - 1.5, Ti - Ri * 0.4], [Mi + Oi - 1.5, Ti + Ri * 0.4], [Si, Ti + Ri * 0.8], [Mi + 1.5, Ti + Ri * 0.8]]); return; }
if (/luva|tampao|cap/.test(Ki)) { Ui([[Si - Oi * 0.2, Ti - Ri * 0.7], [Si + Oi * 0.2, Ti - Ri * 0.7], [Si + Oi * 0.2, Ti + Ri * 0.7], [Si - Oi * 0.2, Ti + Ri * 0.7]]); return; }
if (/^ac-/.test(Ki)) { Ji.poli([[Si - Pi * 0.4, Ti - Pi * 0.3], [Si + Pi * 0.4, Ti + Pi * 0.3], [Si + Pi * 0.4, Ti - Pi * 0.3], [Si - Pi * 0.4, Ti + Pi * 0.3]], "HID-SIMBOLO", true); return; }
if (/^pc-/.test(Ki)) { Ui([[Si - Pi * 0.4, Ti - Pi * 0.4], [Si + Pi * 0.4, Ti - Pi * 0.4], [Si + Pi * 0.4, Ti + Pi * 0.4], [Si - Pi * 0.4, Ti + Pi * 0.4]]); for (var Vi = 1; Vi < 4; Vi++) Ji.linha(Si - Pi * 0.4 + Pi * 0.2 * Vi, Ti - Pi * 0.3, Si - Pi * 0.4 + Pi * 0.2 * Vi, Ti + Pi * 0.3, "HID-COTA"); return; }
if (/bacia/.test(Ki)) { var Wi = []; for (var Xi = 0; Xi <= 12; Xi++) { var Yi = Math.PI * Xi / 12; Wi.push([Si - Oi * 0.15 + Math.sin(Yi) * Oi * 0.3, Ti - Math.cos(Yi) * Pi * 0.38]); } Wi.push([Si - Oi * 0.15, Ti + Pi * 0.38]); Ui(Wi); return; }
if (/chuveiro|ducha/.test(Ki)) { Ji.circ(Si, Ti, Pi * 0.35, "HID-SIMBOLO"); Ji.ponto(Si, Ti, Pi * 0.08, "#000"); return; }
Ui([[Si - Oi * 0.3, Ti - Pi * 0.35], [Si + Oi * 0.3, Ti - Pi * 0.35], [Si + Oi * 0.3, Ti + Pi * 0.35], [Si - Oi * 0.3, Ti + Pi * 0.35]]);
if (/lavatorio|cuba|pia|tanque/.test(Ki)) Ji.circ(Si, Ti, Pi * 0.15, "HID-SIMBOLO");
}
var Md = { agua_fria: "ÁGUA FRIA", agua_quente: "ÁGUA QUENTE", esgoto: "ESGOTO", ventilacao: "VENTILAÇÃO", pluvial: "ÁGUAS PLUVIAIS", incendio: "INCÊNDIO", industrial: "FLUIDO INDUSTRIAL", gas: "GÁS (GLP)", "": "LOUÇAS, METAIS E EQUIPAMENTOS" };
function Nd() { return Math.max(b.quadro.letra, b.quadro.letraMin); }
function Od(Ji, Ki) {
var Li = b.quadro, Mi = Nd(), Ni = Mi * 1.08, Oi = Li.pad * 1.4, Pi = D(Ji).filter(function (Wi) { return Wi && !Wi.grupo; }), Qi = {};
function Ri(Wi) { return Pi.reduce(function (Xi, Yi) { return Math.max(Xi, Wi(Yi)); }, 0); }
function Si(Wi) { return J(Wi.quantidade, Wi.unidade === "m" ? 2 : 0); }
Qi.item = Math.max(Li.itemMin, L("ITEM", Ni) + Oi, L(String(Math.max(Pi.length, 10)), Mi) + Oi);
Qi.peca = Li.icone + Li.pecaFolga;
Qi.desc = Math.min(Li.descMax, Math.max(L("DESCRIÇÃO", Ni) + 2 * Li.pad, Ri(function (Wi) { return L(E(Wi.descricao), Mi); }) + 2 * Li.pad));
Qi.sis = Math.max(L("SISTEMA", Ni), Ri(function (Wi) { return L(O[Wi.sistema] || "-", Ni); })) + Oi;
Qi.un = Math.max(L("UN", Ni), Ri(function (Wi) { return L(E(Wi.unidade), Mi); })) + Oi;
Qi.qtd = Math.max(L("QUANT.", Ni), Ri(function (Wi) { return L(Si(Wi), Mi * 1.08); })) + Oi;
var Ti = 0; Object.keys(Md).forEach(function (Wi) { Ti = Math.max(Ti, L(Md[Wi], Mi * 1.1) + 2 * Li.pad + 4); });
var Ui = Qi.item + Qi.peca + Qi.desc + Qi.sis + Qi.un + Qi.qtd;
if (Ui < Ti) { Qi.desc += Ti - Ui; Ui = Ti; }
if (Ki && Ui > Ki) { var Vi = Math.min(Ui - Ki, Qi.desc - (L("DESCRIÇÃO", Ni) + 2 * Li.pad)); if (Vi > 0) { Qi.desc -= Vi; Ui -= Vi; } }
Qi.total = Ui; return Qi;
}
function Pd(Ji, Ki, Li) {
var Mi = null;
for (var Ni = b.quadro.linha; Ni >= b.auto.quadroLinhaMin - 1e-9; Ni -= 0.5) {
var Oi = Rd(Ji, Ki, Ni, Li);
if (!Mi || Oi.paginas.length < Mi.paginas.length) Mi = Oi;
if (Oi.paginas.length <= 1) break;
}
return Mi;
}
function Qd(Ji) { var Ki = {}, Li = b.quadro; for (var Mi in Li) if (Object.prototype.hasOwnProperty.call(Li, Mi)) Ki[Mi] = Li[Mi]; if (Ji && Ji < Li.linha) { Ki.linha = Ji; Ki.icone = Math.min(Li.icone, Ji - 1.5); } return Ki; }
function Rd(Ji, Ki, Li, Mi) {
var Ni = Mi && Mi.area || Ji.geo.area, Oi = b.quadro, Pi = Math.floor((Ni.h - b.titulo - Oi.cab - 4) / Li), Qi = Mi && Mi.nCol || (Ni.w >= 2 * 280 ? 2 : 1), Ri = [], Si = null, Ti = 0, Ui = 0, Vi = null;
Ki.forEach(function (Wi) {
var Xi = Wi.sistema !== Vi ? 2 : 1;
if (!Si || Ui + Xi > Pi) { if (Si && Ti + 1 < Qi) { Ti++; } else { Si = { cols: [] }; Ri.push(Si); Ti = 0; } Si.cols[Ti] = Si.cols[Ti] || []; Ui = 0; Vi = null; Xi = 2; }
Si.cols[Ti] = Si.cols[Ti] || [];
if (Wi.sistema !== Vi) { Si.cols[Ti].push({ grupo: Md[Wi.sistema] || Wi.sistema.toUpperCase(), sis: Wi.sistema }); Ui++; Vi = Wi.sistema; }
Si.cols[Ti].push(Wi); Ui++;
});
return { paginas: Ri, nCol: Qi, linha: Li, larg: Od(Ki, (Ni.w - (Qi - 1) * Oi.gap) / Qi), letra: Nd() };
}
var Sd = null;
function Td(Ji, Ki, Li, Mi, Ni) {
var Oi = Sd && Ki ? Sd[Ki] : null; if (!Oi || !Oi.jpeg) return false;
We = We || {}; var Pi = "i" + Ki.replace(/[^A-Za-z0-9]/g, "");
We[Pi] = { jpeg: Oi.jpeg, pxW: Oi.pxW, pxH: Oi.pxH };
Ji.add('<image data-im="' + Pi + '" x="' + G(Li) + '" y="' + G(Mi) + '" width="' + G(Ni) + '" height="' + G(Ni) + '" preserveAspectRatio="none" href="' + Oi.url + '"/>');
return true;
}
function Ud(Ji) {
return { letra: Nd(), larg: function (Ki, Li) { return T(String(Ki).replace(/×/g, "x"), Li) * b.quadro.folgaLarg; }, texto: Vd, nomeSis: Md, imagem: Td, vetor: Ld,
corSis: function (Ki) { var Li = Ji && Ji.E.camadas["HID-" + (O[Ki] || "AF") + "-TUBO"]; return Ki && Li ? Li.cor : "#6b7280"; } };
}
function Vd(Ji, Ki, Li, Mi, Ni, Oi, Pi) {
var Qi = { semCaixa: true }, Ri; for (Ri in Oi) if (Object.prototype.hasOwnProperty.call(Oi, Ri)) Qi[Ri] = Oi[Ri];
Ji.texto(Ki, Li, Mi, Ni, Qi); if (!E(Mi)) return;
var Si = T(E(Mi), Ni), Ti = Qi.al === "D" ? Ki - Si : Qi.al === "C" ? Ki - Si / 2 : Ki, Ui = Li - 0.76 * Ni, Vi = Li + 0.18 * Ni;
if (Pi && Ji.tb && Ji.tb.length) Ji.tb[Ji.tb.length - 1] = [Ti, Ui, Ti + Si, Vi];
if (Ji.caixas) Ji.caixas.push({ s: E(Mi), p: [[Ti, Ui], [Ti + Si, Ui], [Ti + Si, Vi], [Ti, Vi]] });
}
function Wd(Ji) { return { w: Ji.w - 2, h: Ji.h - b.titulo - 4 }; }
function Xd(Ji, Ki) { return A().paginar(Ki, Wd(Ji.geo.area), Ud(null)); }
function Yd(Ji) { return !!A() && !(Ji && Ji.quadroTabela); }
function Zd(Ji) {
if (Ji.quadroCartoes && Ji.quadroPagina) {
var Ki = Ji.geo.area, Li = Ji.quadroCartoes, Mi = Math.max(0, Ki.w - Li.larg.total);
W(Ji.D, Ki.x + 4, Ki.y + 2, Ji.titulo, false, Ji.quadroSub || "Quantidades do modelo (tubo em m, peças em un) - a mesma lista do memorial e da planilha");
A().desenhar(Ji.D, Li, Ji.quadroPagina, Ki.x + (Ji.quadroEsq ? 0 : Mi / 2), Ki.y + b.titulo + 2, Ud(Ji.D));
Ji.prims.push({ linhas: [], simbolos: [], textos: [], trechos: [] });
return { escala: "-" };
}
var Ni = Ji.D, Oi = Ji.geo.area, Pi = Ni.E.T, Qi = Qd(Ji.quadroLinha), Ri = Ji.quadroPagina, Si = Nd();
W(Ni, Oi.x + 4, Oi.y + 2, Ji.titulo, false, Ji.quadroSub || "Quantidades do modelo (tubo em m, peças em un) - a mesma lista do memorial e da planilha");
if (!Ri) { Ni.texto(Oi.x + b.erroX, Oi.y + b.vazioY, "Lista de material indisponível (js/hidpecas.js não carregou): não verificado.", Pi.nota, { cor: b.vermelho }); return { escala: "-" }; }
var Ti = Ji.quadroNCol, Ui = Ji.quadroItem0 || 0, Vi = Ji.quadroLarg;
if (!Vi) { var Wi = []; Ri.cols.forEach(function (bj) { D(bj).forEach(function (cj) { if (!cj.grupo) Wi.push(cj); }); }); Vi = Od(Wi, (Oi.w - (Ti - 1) * Qi.gap) / Ti); }
var Xi = [Vi.item, Vi.peca, Vi.desc, Vi.sis, Vi.un, Vi.qtd], Yi = Vi.total, Zi = Ti * Yi + (Ti - 1) * Qi.gap, _i = Ji.quadroEsq ? Oi.x : Oi.x + Math.max(0, (Oi.w - Zi) / 2), $i = Qi.pad * 0.7;
function aj(bj) { var cj = Ni.E.camadas["HID-" + (O[bj] || "AF") + "-TUBO"]; return bj && cj ? cj.cor : "#6b7280"; }
Ri.cols.forEach(function (bj, cj) {
var dj = _i + cj * (Yi + Qi.gap), ej = Oi.y + b.titulo, fj = [dj]; Xi.forEach(function (jj) { fj.push(fj[fj.length - 1] + jj); });
var gj = ["ITEM", "PEÇA", "DESCRIÇÃO", "SISTEMA", "UN", "QUANT."];
Ni.fundo(dj, ej, Yi, Qi.cab, Qi.corCab);
gj.forEach(function (jj, kj) { Ni.texto(kj === 2 ? fj[kj] + Qi.pad : (kj === 5 ? fj[6] - $i : (fj[kj] + fj[kj + 1]) / 2), ej + Qi.cab / 2 + Si * 0.36, jj, Si, { al: kj === 2 ? "E" : (kj === 5 ? "D" : "C"), cor: "#000000" }); });
ej += Qi.cab;
var hj = 0, ij = "";
bj.forEach(function (jj) {
if (jj.grupo) {
ij = jj.sis != null ? jj.sis : ij;
Ni.fundo(dj, ej, Yi, Qi.grupo, Qi.corGrupo); Ni.fundo(dj, ej, 1.6, Qi.grupo, aj(jj.sis));
Ni.texto(dj + Qi.pad + 1.5, ej + Qi.grupo / 2 + Si * 1.1 * 0.36, jj.grupo, Si * 1.1, { peso: 0.24, cor: "#1f2937" });
ej += Qi.grupo; hj = 0; return;
}
Ui++;
var kj = ej + Qi.linha / 2 + Si * 0.36;
if (hj++ % 2) Ni.fundo(dj, ej, Yi, Qi.linha, Qi.corZebra);
if (!Td(Ni, jj.icone, fj[1] + (Xi[1] - Qi.icone) / 2, ej + (Qi.linha - Qi.icone) / 2, Qi.icone)) Ld(Ni, jj.icone, jj.sistema, fj[1] + (Xi[1] - Qi.icone) / 2, ej + (Qi.linha - Qi.icone) / 2 + Qi.icone * 0.2, Qi.icone, Qi.icone * 0.6);
Ni.texto((fj[0] + fj[1]) / 2, kj, I(Ui), Si, { al: "C", cor: "#6b7280" });
var lj = Ji.AP.quebrar(jj.descricao, Si, Xi[2] - Qi.pad * 1.2);
if (lj.length > 2) { lj = [lj[0], lj.slice(1).join(" ")]; }
var mj = ej + Qi.linha / 2 - (lj.length - 1) * Si * 0.62 + Si * 0.36;
lj.forEach(function (nj, oj) { Ni.texto(fj[2] + Qi.pad, mj + oj * Si * 1.24, nj, Si, {}); });
Ni.texto((fj[3] + fj[4]) / 2, kj, (O[jj.sistema] || "-"), Si, { al: "C", cor: aj(jj.sistema), peso: 0.2 });
Ni.texto((fj[4] + fj[5]) / 2, kj, jj.unidade, Si, { al: "C" });
Ni.texto(fj[6] - $i, kj, J(jj.quantidade, jj.unidade === "m" ? 2 : 0), Si * 1.08, { al: "D", peso: 0.24 });
ej += Qi.linha; Ni.linha(dj, ej, dj + Yi, ej, "HID-COTA");
});
Ni.linha(dj, Oi.y + b.titulo, dj, ej, "HID-TABELA"); Ni.linha(dj + Yi, Oi.y + b.titulo, dj + Yi, ej, "HID-TABELA"); Ni.linha(dj, ej, dj + Yi, ej, "HID-TABELA");
});
Ji.prims.push({ linhas: [], simbolos: [], textos: [], trechos: [] });
return { escala: "-" };
}
function _d(Ji, Ki, Li, Mi, Ni, Oi, Pi) {
var Qi = 0, Ri = Ki.y + b.titulo + 2, Si = Ki.y + Ki.h - 2;
function Ti() { Qi++; Ri = Ki.y + b.titulo + 2; }
D(Ji).forEach(function (Ui) {
if (Ui.tabela) {
var Vi = Bg(Mi, Ui, Oi, Ni, Li.titulo * 0.8); if (Ri + Vi > Si) Ti();
if (Pi) Ri = Cg(Pi, Mi, Ui, Ki.x + Qi * (Ni + 10), Ri, Ni, Oi, Li.titulo * 0.8); else Ri += Vi;
return;
}
if (Ri + Oi * 3 > Si) Ti();
var Wi = Ki.x + Qi * (Ni + 10);
if (Pi) Pi.texto(Wi, Ri + Li.titulo * 0.76, Ui.titulo, Li.titulo * 0.8, { peso: 0.26, cor: Ui.cor });
Ri += Li.titulo * 1.4;
Ui.itens.forEach(function (Xi, Yi) {
var Zi = Xi && typeof Xi === "object" ? Xi : { t: E(Xi) }, _i = Ui.numerar ? (Yi + 1) + "- " : "- ", $i = Mi.quebrar(Zi.t, Oi, Ni - L(_i, Oi));
if (Ri + $i.length * Oi * b.notaLinha > Si) { Ti(); Wi = Ki.x + Qi * (Ni + 10); }
if (Pi) Pi.texto(Wi, Ri + Oi * Vg(), _i, Oi, { cor: Zi.cor || Ui.cor });
$i.forEach(function (aj) { if (Pi) Pi.texto(Wi + L(_i, Oi), Ri + Oi * Vg(), aj, Oi, { cor: Zi.cor || Ui.cor }); Ri += Oi * b.notaLinha; });
Ri += b.notaEntre;
});
Ri += b.blocoEntre;
});
return Qi;
}
function $d(Ji) { var Ki = Math.min(160, Ji.w), Li = Math.max(1, Math.floor(Ji.w / (Ki + 10))); return { nc: Li, cw: (Ji.w - (Li - 1) * 10) / Li }; }
function ae(Ji) { return [Ji.nota, Ji.nota * 0.92, Ji.nota * 0.84, Ji.minimo]; }
function be(Ji, Ki, Li, Mi) {
var Ni = $d(Ki), Oi = ae(Li), Pi = 0;
while (Pi < Oi.length && _d(Ji, Ki, Li, Mi, Ni.cw, Oi[Pi], null) >= Ni.nc) Pi++;
return Pi < Oi.length ? Oi[Pi] : null;
}
function ce(Ji, Ki, Li, Mi) {
Ji = D(Ji); if (!Ji.length || be(Ji, Ki, Li, Mi) != null) return [Ji];
var Ni = $d(Ki), Oi = [], Pi = [];
Ji.forEach(function (Qi) { if (Pi.length && _d(Pi.concat([Qi]), Ki, Li, Mi, Ni.cw, Li.nota, null) >= Ni.nc) { Oi.push(Pi); Pi = []; } Pi.push(Qi); });
if (Pi.length) Oi.push(Pi);
return Oi;
}
function de(Ji) {
var Ki = Ji.D, Li = Ji.geo.area, Mi = Ki.E.T, Ni = $d(Li);
W(Ki, Li.x + 4, Li.y + 2, Ji.titulo, false, "");
var Oi = be(Ji.blocosExtra, Li, Mi, Ji.AP); if (Oi == null) Oi = Mi.minimo;
var Pi = _d(Ji.blocosExtra, Li, Mi, Ji.AP, Ni.cw, Oi, Ki);
if (Pi >= Ni.nc) Ji.avisos.push("Folha " + I(Ji.n) + ": as notas passaram da área da folha — usar folha maior.");
Ji.prims.push({ linhas: [], simbolos: [], textos: [], trechos: [] });
return { escala: "-" };
}
function ee(Ji, Ki, Li, Mi, Ni) {
var Oi = C(); if (!Oi || !Ki) return false;
var Pi; try { Pi = Oi(0, "M"); Pi.addData(String(Ki)); Pi.make(); } catch (Vi) { return false; }
var Qi = Pi.getModuleCount(), Ri = 4, Si = Ni / (Qi + 2 * Ri), Ti, Ui;
Ji.fundo(Li, Mi, Ni, Ni, "#fff");
for (Ti = 0; Ti < Qi; Ti++) for (Ui = 0; Ui < Qi; Ui++) if (Pi.isDark(Ti, Ui)) Ji.fundo(Li + (Ui + Ri) * Si, Mi + (Ti + Ri) * Si, Si, Si, "#000");
return true;
}
function fe(Ji) { return E(Ji && Ji.portal).trim() || E(Ji && Ji.qr).trim(); }
function ge(Ji, Ki) {
Ji = E(Ji).trim(); Ki = D(Ki).map(function (Oi) { return E(Oi).trim(); }).filter(function (Oi) { return Oi; });
if (!Ji || !Ki.length) return "";
var Li = Ji.indexOf("#"), Mi = Li < 0 ? Ji : Ji.slice(0, Li), Ni = Li < 0 ? "" : Ji.slice(Li);
return Mi + (Mi.indexOf("?") < 0 ? "?" : "&") + b.qrParam + "=" + encodeURIComponent(Ki.join(b.qrSep)) + Ni;
}
function he(Ji, Ki) {
var Li = [], Mi = [];
if (Ji && D(Ji.ambientes).length) D(Ji.ambientes).forEach(function (Pi) { if (Pi && (Pi.id || Pi.nome)) { Li.push(E(Pi.id || Pi.nome)); Mi.push(E(Pi.nome || Pi.id)); } });
else if (Ji && Ji.ambiente) { var Ni = E(Ji.ambiente), Oi = Ni; D(Ki).forEach(function (Pi) { if (Pi && E(Pi.id) === Ni && Pi.nome) Oi = E(Pi.nome); }); Li.push(Ni); Mi.push(Oi); }
return Li.length ? { ids: Li, nomes: Mi } : null;
}
function ie(Ji, Ki, Li) {
var Mi = b.qrRotSep + b.qrRotAmb, Ni = D(Ji).join(b.qrRotJunta), Oi = Ni + Mi;
while (L(Oi, Ki) > Li && Ni.length > 1) { Ni = Ni.slice(0, Ni.length - 1); Oi = Ni + b.qrReticencia + Mi; }
return Oi;
}
function je(Ji, Ki, Li) {
var Mi = Ki[0], Ni = Ki[1][0] - Mi[0], Oi = Ki[1][1] - Mi[1], Pi = Ki[3][0] - Mi[0], Qi = Ki[3][1] - Mi[1], Ri = Math.sqrt(Ni * Ni + Oi * Oi), Si = Math.sqrt(Pi * Pi + Qi * Qi);
if (Ri < 1e-9 || Si < 1e-9) return false;
function Ti(cj, dj) { var ej = cj - Mi[0], fj = dj - Mi[1]; return [(ej * Ni + fj * Oi) / Ri, (ej * Pi + fj * Qi) / Si]; }
var Ui = Ti(Ji[0], Ji[1]), Vi = Ti(Ji[2], Ji[3]), Wi = 0, Xi = 1, Yi = [Vi[0] - Ui[0], Vi[1] - Ui[1]];
var Zi = [[-Yi[0], Ui[0] - Li], [Yi[0], Ri - Li - Ui[0]], [-Yi[1], Ui[1] - Li], [Yi[1], Si - Li - Ui[1]]];
for (var _i = 0; _i < 4; _i++) {
var $i = Zi[_i][0], aj = Zi[_i][1];
if (Math.abs($i) < 1e-12) { if (aj < 0) return false; continue; }
var bj = aj / $i;
if ($i < 0) { if (bj > Xi) return false; if (bj > Wi) Wi = bj; } else { if (bj < Wi) return false; if (bj < Xi) Xi = bj; }
}
return Wi < Xi;
}
function ke(Ji, Ki, Li) {
var Mi = Li[0], Ni = Li[1][0] - Mi[0], Oi = Li[1][1] - Mi[1], Pi = Li[3][0] - Mi[0], Qi = Li[3][1] - Mi[1], Ri = Math.sqrt(Ni * Ni + Oi * Oi), Si = Math.sqrt(Pi * Pi + Qi * Qi);
if (Ri < 1e-9 || Si < 1e-9) return false;
var Ti = Ji - Mi[0], Ui = Ki - Mi[1], Vi = (Ti * Ni + Ui * Oi) / Ri, Wi = (Ti * Pi + Ui * Qi) / Si;
return Vi >= 0 && Vi <= Ri && Wi >= 0 && Wi <= Si;
}
function le(Ji, Ki) {
var Li = [], Mi = [], Ni = [], Oi = b.chamadaRota.enc;
Ji.forEach(function (Pi) {
D(Ki && Ki.chamadas).forEach(function (Qi) { if (!ke(Qi[0], Qi[1], Pi.p) && je(Qi, Pi.p, Oi) && Ni.length < b.parEx * 4) Ni.push([Pi.s, "chamada"]); });
D(Ki && Ki.tubos).forEach(function (Qi) { if (je(Qi, Pi.p, Oi) && Li.length < b.parEx * 4) Li.push([Pi.s, Qi.id || "tubo"]); });
D(Ki && Ki.cotas).forEach(function (Qi) { if (je(Qi, Pi.p, Oi) && Mi.length < b.parEx * 4) Mi.push([Pi.s, "cota"]); });
});
return { rotuloTubo: Li, rotuloCota: Mi, chamadaTexto: Ni };
}
function me(Ji, Ki, Li, Mi, Ni) {
var Oi = b.chamadaRota.enc, Pi = [[[Ki, Li], [Mi, Ni]], [[Ki, Li], [Ki, Ni], [Mi, Ni]], [[Ki, Li], [Mi, Li], [Mi, Ni]]];
b.chamadaRota.fracoes.forEach(function (Wi) {
Pi.push([[Ki, Li], [Ki + (Mi - Ki) * Wi, Li], [Ki + (Mi - Ki) * Wi, Ni], [Mi, Ni]]);
Pi.push([[Ki, Li], [Ki, Li + (Ni - Li) * Wi], [Mi, Li + (Ni - Li) * Wi], [Mi, Ni]]);
});
b.chamadaRota.desvios.forEach(function (Wi) {
[-1, 1].forEach(function (Xi) {
Pi.push([[Ki, Li], [Ki + Xi * Wi, Li], [Ki + Xi * Wi, Ni], [Mi, Ni]]);
Pi.push([[Ki, Li], [Ki, Li + Xi * Wi], [Mi, Li + Xi * Wi], [Mi, Ni]]);
Pi.push([[Ki, Li], [Ki + Xi * Wi, Li], [Ki + Xi * Wi, Ni + Xi * Wi], [Mi, Ni + Xi * Wi], [Mi, Ni]]);
});
});
for (var Qi = 0; Qi < Pi.length; Qi++) {
var Ri = Pi[Qi], Si = true;
for (var Ti = 0; Ti + 1 < Ri.length && Si; Ti++) {
var Ui = [Ri[Ti][0], Ri[Ti][1], Ri[Ti + 1][0], Ri[Ti + 1][1]];
for (var Vi = 0; Vi < Ji.length && Si; Vi++) if (!ke(Ui[0], Ui[1], Ji[Vi].p) && je(Ui, Ji[Vi].p, Oi)) Si = false;
}
if (Si) return Ri;
}
return null;
}
var ne = (function () {
var Ji = [[1, "#ff0000"], [2, "#ffff00"], [3, "#00ff00"], [4, "#00ffff"], [5, "#0000ff"], [6, "#ff00ff"], [7, "#000000"], [8, "#808080"], [9, "#c0c0c0"]];
for (var Ki = 1; Ki < 25; Ki++) {
var Li = (Ki - 1) * 15, Mi = Ni(Li);
Ji.push([Ki * 10, Mi]); Ji.push([Ki * 10 + 4, Ni(Li, 0.5)]);
}
function Ni(Oi, Pi) {
Pi = Pi == null ? 1 : Pi;
var Qi = Pi, Ri = Qi * (1 - Math.abs((Oi / 60) % 2 - 1)), Si = 0, Ti = 0, Ui = 0, Vi = Math.floor(Oi / 60);
if (Vi === 0) { Si = Qi; Ti = Ri; } else if (Vi === 1) { Si = Ri; Ti = Qi; } else if (Vi === 2) { Ti = Qi; Ui = Ri; } else if (Vi === 3) { Ti = Ri; Ui = Qi; } else if (Vi === 4) { Si = Ri; Ui = Qi; } else { Si = Qi; Ui = Ri; }
function Wi(Xi) { var Yi = Math.round(Xi * 255).toString(16); return Yi.length < 2 ? "0" + Yi : Yi; }
return "#" + Wi(Si) + Wi(Ti) + Wi(Ui);
}
return Ji;
})();
function oe(Ji) {
var Ki = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(E(Ji)); if (!Ki) return 7;
var Li = parseInt(Ki[1], 16), Mi = parseInt(Ki[2], 16), Ni = parseInt(Ki[3], 16), Oi = 7, Pi = Infinity;
ne.forEach(function (Qi) { var Ri = /^#(..)(..)(..)$/.exec(Qi[1]), Si = Math.pow(Li - parseInt(Ri[1], 16), 2) + Math.pow(Mi - parseInt(Ri[2], 16), 2) + Math.pow(Ni - parseInt(Ri[3], 16), 2); if (Si < Pi) { Pi = Si; Oi = Qi[0]; } });
return Oi;
}
function pe(Ji) { var Ki = {}, Li = /([\w:-]+)="([^"]*)"/g, Mi; while ((Mi = Li.exec(Ji))) Ki[Mi[1]] = Mi[2]; return Ki; }
function qe(Ji) { return E(Ji).replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, "\"").replace(/&amp;/g, "&"); }
function re(Ji) {
var Ki = B(); if (!Ki || !Ji || !Ji.ok || !Ji.folhas.length) return null;
var Li = Ki.novoDoc({ unidade: "mm" }), Mi = Z(), Ni = b.folgaFolha * 8;
Li.escala = 1;
function Oi(Qi, Ri, Si) {
var Ti = E(Qi), Ui = Mi.camadas[Ti] || {}, Vi = Si.stroke && Si.stroke !== "none" ? Si.stroke : Si.fill;
if (Ri) Ti = /MOLDURA/.test(Ti) ? "FOLHA-MOLDURA" : (/-TUBO$/.test(Ti) ? "FOLHA-LEGENDA" : "FOLHA-CARIMBO");
else if (!/^HID-/.test(Ti)) Ti = "HID-SIMBOLO";
Li.especificar(Ti, Ui.mm || +Si["stroke-width"] || 0.18, (Si["stroke-dasharray"] || Ui.dash) ? "TRACEJADO" : null, oe(Ui.cor || Vi || "#000"));
return Li.camada(Ti);
}
var Pi = 0;
Ji.folhas.forEach(function (Qi) {
var Ri = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(Qi.svg) || [], Si = +Ri[1] || 0, Ti = +Ri[2] || 0, Ui = Qi.svg.indexOf('<g data-folha-moldura="1">');
function Vi(vj, wj) { return [Pi + (+vj), Ti - (+wj)]; }
var Wi = /<(line|polygon|polyline|rect|circle|text)\b([^>]*?)(\/?)>([^<]*)/g, Xi;
while ((Xi = Wi.exec(Qi.svg))) {
var Yi = Xi[1], Zi = pe(Xi[2]), _i = Zi.fill, $i = Zi.stroke && Zi.stroke !== "none" ? Zi.stroke : null, aj = Ui >= 0 && Xi.index > Ui, bj = Zi["data-cam"];
if (Yi === "line" && $i) { var cj = Vi(Zi.x1, Zi.y1), dj = Vi(Zi.x2, Zi.y2); Li.linha(Oi(bj, aj, Zi), cj[0], cj[1], dj[0], dj[1]); }
else if (Yi === "polygon" || Yi === "polyline") {
var ej = E(Zi.points).trim().split(/\s+/).map(function (vj) { var wj = vj.split(","); return Vi(wj[0], wj[1]); });
if (Yi === "polygon" && _i && _i !== "none" && ej.length > 2 && !/^#f+$/i.test(_i)) Li.hachura(Li.camada((aj ? "FOLHA" : bj || "HID-SIMBOLO") + "-CHEIO", 0.13, null, oe(_i)), [ej], 1, true);
if ($i) Li.poli(Oi(bj, aj, Zi), ej, Yi === "polygon");
}
else if (Yi === "rect") {
var fj = +Zi.x, gj = +Zi.y, hj = +Zi.width, ij = +Zi.height, jj = [Vi(fj, gj), Vi(fj + hj, gj), Vi(fj + hj, gj + ij), Vi(fj, gj + ij)];
if ($i) Li.poli(Oi(bj, aj, Zi), jj, true);
else if (_i === "#000") Li.hachura(Li.camada("FOLHA-QR", 0.13, null, 7), [jj], 1, true);
}
else if (Yi === "circle") { var kj = Vi(Zi.cx, Zi.cy); if ($i) Li.circulo(Oi(bj, aj, Zi), kj[0], kj[1], +Zi.r); else if (_i && _i !== "none") Li.hachura(Li.camada(aj ? "FOLHA-CHEIO" : "HID-SIMBOLO-CHEIO", 0.13, null, 7), [se(kj, +Zi.r)], 1, true); }
else if (Yi === "text" && Xi[3] !== "/") {
var lj = qe(Xi[4]); if (!lj.trim()) continue;
var mj = Vi(Zi.x, Zi.y), nj = /rotate\(([-\d.eE]+)/.exec(Zi.transform || ""), oj = Zi["text-anchor"], pj = +Zi["font-size"], qj = nj ? -(+nj[1]) : 0;
var rj = Zi.fill && Zi.fill !== "#000" && Zi.fill !== "none";
var sj = Li.camada(aj ? (rj ? "FOLHA-TEXTO-PEND" : "FOLHA-TEXTO") : (rj ? "HID-TEXTO-PEND" : "HID-TEXTO"), 0.18, null, rj ? oe(Zi.fill) : 7);
if (oj === "end") { var tj = L(lj, pj), uj = qj * Math.PI / 180; mj = [mj[0] - tj * Math.cos(uj), mj[1] - tj * Math.sin(uj)]; }
Li.texto(sj, mj[0], mj[1], pj * b.letraDxf, lj, qj, oj === "middle");
}
}
Pi += Si + Ni;
});
return Ki.escrever(Li);
}
function se(Ji, Ki) { var Li = []; for (var Mi = 0; Mi < 16; Mi++) Li.push([Ji[0] + Ki * Math.cos(Mi * Math.PI / 8), Ji[1] + Ki * Math.sin(Mi * Math.PI / 8)]); return Li; }
var te = ["plantas", "cortes", "isometricos", "perspectivas", "ambientes", "esquema", "detalhes", "quadro", "isoprancha", "reservatorio", "analista"];
var ue = { plantas: "Plantas por pavimento e sistema", cortes: "Cortes das paredes hidráulicas", isometricos: "Isométricos por ambiente (unifilar)", perspectivas: "Perspectiva isométrica 3D por ambiente", ambientes: "Isométrico por ambiente (planta, isométrico com balões, tabelas)",
esquema: "Corte esquemático do sanitário (e esquema vertical das colunas que ele não mostra)", detalhes: "Detalhes típicos", quadro: "Quadro de materiais", isoprancha: "Isométricos (prancha única: geral, por ambiente e caixa d'água)", reservatorio: "Reservatório (planta cotada e corte com os DN das ligações)", analista: "Quadro de pressões nos pontos e rede externa de esgoto (perfil e quadros)" };
var ve = ["agua_fria", "agua_quente", "esgoto", "pluvial", "incendio", "industrial", "gas", "tratamento"];
var we = ["AUTO", "A0", "A1", "A2", "A3", "A4"];
function xe(Ji, Ki, Li, Mi) {
var Ni = 0, Oi = 0, Pi = b.ambFolga * 2, Qi = 1;
Li.forEach(function (Wi) {
var Xi = 0;
["agua_fria", "agua_quente", "esgoto", "pluvial", "incendio", "industrial", "gas"].forEach(function (Yi) {
var Zi = ea(Ki, Yi, Wi); if (!Zi.length) return;
if (Zi.some(function (aj) { return !aj.vertical; })) Xi++;
var _i = [], $i = []; Zi.forEach(function (aj) { _i.push(aj.p1.x, aj.p2.x); $i.push(aj.p1.z, aj.p2.z); });
Ni = Math.max(Ni, Math.max.apply(null, _i) - Math.min.apply(null, _i) + Pi); Oi = Math.max(Oi, Math.max.apply(null, $i) - Math.min.apply(null, $i) + Pi);
});
Qi = Math.max(Qi, Math.min(2, Xi));
});
function Ri(Wi) { return !Wi || Wi.agrupar !== false; }
var Si = F(Mi.escala, null) || b.escalaAlvo, Ti = 1000 / Si, Ui = g().K.margem * 2 + b.folgaFolha;
function Vi(Wi) {
for (var Xi = 0; Xi < b.formatosAuto.length; Xi++) {
var Yi = X(Ji, b.formatosAuto[Xi]);
if (Wi * Ni * Ti + (Wi - 1) * b.auto.gap + Ui <= Yi.area.w && Oi * Ti + Ui + b.titulo <= Yi.area.h) return b.formatosAuto[Xi];
}
return null;
}
return (Qi > 1 && Ri(Mi) && Vi(Qi)) || Vi(1) || b.formatosAuto[b.formatosAuto.length - 1];
}
function ye() {
var Ji = {}; te.forEach(function (Ki) { Ji[Ki] = Ki !== "isoprancha"; });
return { versao: 1, isoFormato: b.isos.formato, sistemas: [], formato: "AUTO", escala: "auto", prefixo: "HID", revisao: "R00", descricaoRevisao: "EMISSÃO INICIAL - PROJETO EXECUTIVO",
nivelPlanta: "medio", arquitetura: true, agrupar: true, ampliacao: false, mostrarCalculo: false, cotaFundo: true, etiquetasTela: true, qr: "", portal: "", conjuntos: Ji, mosaico: true, contexto: "linhas", perspectiva: { vista: "SE", auto: true, ambientes: [] } };
}
function ze(Ji) {
var Ki = Ji && typeof Ji === "object" ? Ji : {}, Li = ye();
if (we.indexOf(E(Ki.formato).toUpperCase()) >= 0) Li.formato = E(Ki.formato).toUpperCase();
var Mi = F(Ki.escala, null); if (Mi && b.escalas.indexOf(Mi) >= 0) Li.escala = Mi;
var Ni = E(Ki.prefixo).toUpperCase().replace(/[^A-Z0-9-]/g, ""); if (Ni) Li.prefixo = Ni.slice(0, 12);
var Oi = E(Ki.revisao).toUpperCase().trim(); if (/^R\d{1,3}$/.test(Oi)) Li.revisao = Oi; else if (/^\d{1,3}$/.test(Oi)) Li.revisao = "R" + I(+Oi);
if (E(Ki.descricaoRevisao).trim()) Li.descricaoRevisao = E(Ki.descricaoRevisao).trim();
if (Ki.ampliacao === true) Li.ampliacao = true;
if (Ki.nivelPlanta === "baixo") Li.nivelPlanta = "baixo";
if (Ki.arquitetura === false) Li.arquitetura = false;
if (Ki.agrupar === false) Li.agrupar = false;
if (Ki.corteSanitario === false) Li.corteSanitario = false;
if (Ki.quadroTabela === true) Li.quadroTabela = true;
if (Ki.baloesQuadro === false) Li.baloesQuadro = false;
if (Ki.cotaFundo === false) Li.cotaFundo = false;
if (Ki.etiquetasTela === false) Li.etiquetasTela = false;
if (Ki.escalasTela && typeof Ki.escalasTela === "object" && !Array.isArray(Ki.escalasTela)) Li.escalasTela = Ki.escalasTela;
if (Ki.vistasPav && typeof Ki.vistasPav === "object" && !Array.isArray(Ki.vistasPav)) Li.vistasPav = Ki.vistasPav;
if (Ki.mosaico === false) Li.mosaico = false;
if (Ki.contexto === "translucido") Li.contexto = "translucido";
if (Ki.mostrarCalculo === true) Li.mostrarCalculo = true;
if (Ki.chamadaProduto === false) Li.chamadaProduto = false; else if (Ki.chamadaProduto === true) Li.chamadaProduto = true;
if (E(Ki.qr).trim()) Li.qr = E(Ki.qr).trim();
if (E(Ki.portal).trim()) Li.portal = E(Ki.portal).trim();
Li.notasExtra = D(Ki.notasExtra).map(E).filter(function (Si) { return Si.trim(); });
Li.sistemas = D(Ki.sistemas).filter(function (Si) { return ve.indexOf(Si) >= 0; });
var Pi = Ki.perspectiva && typeof Ki.perspectiva === "object" ? Ki.perspectiva : {};
var Qi = E(Pi.vista).toUpperCase();
if (Ae[Qi] != null) Li.perspectiva.vista = Qi;
Li.perspectiva.auto = Pi.auto !== false && (Qi === "" || Qi === "AUTO" || Qi === "SE");
Li.perspectiva.ambientes = D(Pi.ambientes).map(E).filter(function (Si) { return Si; });
var Ri = Ki.conjuntos && typeof Ki.conjuntos === "object" ? Ki.conjuntos : {};
te.forEach(function (Si) { if (Ri[Si] === false) Li.conjuntos[Si] = false; else if ((Si === "ambientes" || Si === "isoprancha") && Ri[Si] === true) Li.conjuntos[Si] = true; });
if (b.isos.formatos.indexOf(E(Ki.isoFormato).toUpperCase()) >= 0) Li.isoFormato = E(Ki.isoFormato).toUpperCase();
return Li;
}
var Ae = { SE: 0, SO: 1, NO: 2, NE: 3 };
function Be(Ji) {
var Ki = /^A(-?[\d.]+)$/.exec(E(Ji)), Li = Ae[Ji] == null ? 0 : Ae[Ji], Mi = Ki ? (+Ki[1]) * Math.PI / 180 : Li * Math.PI / 2, Ni = Math.cos(Mi), Oi = Math.sin(Mi), Pi = g().K.cos, Qi = g().K.sen;
var Ri = function (Ti) { var Ui = Ti.x * Ni - Ti.z * Oi, Vi = Ti.x * Oi + Ti.z * Ni; return { u: (Ui - Vi) * Pi, v: (Ui + Vi) * Qi - Ti.y, d: Ui + Vi + Ti.y, x: Ui, z: Vi }; };
var Si = Math.sqrt((Ni + Oi) * (Ni + Oi) + 1 + (Ni - Oi) * (Ni - Oi));
Ri.viewer = [(Ni + Oi) / Si, 1 / Si, (Ni - Oi) / Si];
return Ri;
}
function Ce(Ji, Ki) {
var Li = [Ji.c[0] - Ji.u[0] * Ji.L / 2, Ji.c[1] - Ji.u[1] * Ji.L / 2], Mi = [Ji.u[0] * Ji.L, Ji.u[1] * Ji.L], Ni = 0, Oi = 1;
var Pi = [[-Mi[0], Li[0] - Ki.x0], [Mi[0], Ki.x1 - Li[0]], [-Mi[1], Li[1] - Ki.z0], [Mi[1], Ki.z1 - Li[1]]];
for (var Qi = 0; Qi < 4; Qi++) {
var Ri = Pi[Qi][0], Si = Pi[Qi][1];
if (Math.abs(Ri) < 1e-12) { if (Si < 0) return null; continue; }
var Ti = Si / Ri; if (Ri < 0) { if (Ti > Oi) return null; if (Ti > Ni) Ni = Ti; } else { if (Ti < Ni) return null; if (Ti < Oi) Oi = Ti; }
}
return Oi - Ni > 1e-3 ? { a: [Li[0] + Mi[0] * Ni, Li[1] + Mi[1] * Ni], b: [Li[0] + Mi[0] * Oi, Li[1] + Mi[1] * Oi] } : null;
}
function De(Ji, Ki, Li, Mi) {
var Ni = [], Oi = Ji.length, Pi = 0, Qi = 0; Ji.forEach(function ($i) { Pi += $i[0]; Qi += $i[1]; }); Pi /= Oi; Qi /= Oi;
var Ri = Ji.map(function ($i) { return Mi({ x: $i[0], y: Li, z: $i[1] }); });
for (var Si = 0; Si < Oi; Si++) {
var Ti = Ji[Si], Ui = Ji[(Si + 1) % Oi], Vi = (Ti[0] + Ui[0]) / 2, Wi = (Ti[1] + Ui[1]) / 2, Xi = Vi - Pi, Yi = Wi - Qi;
var Zi = Mi({ x: Vi + Xi, y: 0, z: Wi + Yi }), _i = Mi({ x: Vi, y: 0, z: Wi });
if (Zi.d - _i.d <= 1e-9) continue;
Ni.push({ pts: [Mi({ x: Ti[0], y: Ki, z: Ti[1] }), Mi({ x: Ui[0], y: Ki, z: Ui[1] }), Mi({ x: Ui[0], y: Li, z: Ui[1] }), Mi({ x: Ti[0], y: Li, z: Ti[1] })], d: _i.d });
}
Ni.push({ pts: Ri, d: Mi({ x: Pi, y: Li, z: Qi }).d, topo: true });
return Ni;
}
var Ee = {};
var Fe = null, Ge = null, He = {};
function Ie(Ji, Ki, Li, Mi, Ni) {
Ni = Ni || {};
var Oi = b.tuboPe, Pi = g().K.tolPiso_m, Qi = Ni.caixa || Ki, Ri = Ni.folga || 0, Si = d("ArqGeo", "./arqgeo.js"), Ti = Ni.teto && Ki.arq ? d("HidCaderno", "./hidcaderno.js") : null, Ui;
var Vi = Li.base != null ? Li.base : Li.cota - b.cortePiso, Wi = Li.sup != null ? Li.sup : Li.topo, Xi = Ti ? Ti.tetoDoComodo(Ji, Ki.arq) + Ti.K.tetoLaje : Infinity;
var Yi = Ki.arq && D(Ki.arq.pts).length >= 3 ? Ki.arq.pts : null, Zi = {}, _i = [], $i = [], aj = {}, bj = [], cj = Yi && Ni.perto !== false ? Math.max(Ri, Oi.shaftM) : Ri;
function dj(qj) { return Math.min(qj.p1.y, qj.p2.y); }
function ej(qj) { return Math.max(qj.p1.y, qj.p2.y); }
function fj(qj) { return ej(qj) - dj(qj) > Pi && Math.hypot(qj.p1.x - qj.p2.x, qj.p1.z - qj.p2.z) <= Pi; }
function gj(qj) { return qj >= Vi - Pi && qj <= Wi + Pi; }
function hj(qj, rj) {
var sj = rj.p2.x - rj.p1.x, tj = rj.p2.y - rj.p1.y, uj = rj.p2.z - rj.p1.z, vj = sj * sj + tj * tj + uj * uj, wj = vj ? Math.max(0, Math.min(1, ((qj.x - rj.p1.x) * sj + (qj.y - rj.p1.y) * tj + (qj.z - rj.p1.z) * uj) / vj)) : 0;
return Tf(qj, { x: rj.p1.x + sj * wj, y: rj.p1.y + tj * wj, z: rj.p1.z + uj * wj }) <= Oi.noM;
}
function ij(qj) { return qj === "ventilacao" ? "esgoto" : qj; }
function jj(qj, rj) { return fj(rj) && Math.hypot(rj.p1.x - qj.p1.x, rj.p1.z - qj.p1.z) <= Oi.noM; }
function kj(qj, rj) {
if (ij(qj.sistema) !== ij(rj.sistema)) return false;
if ([rj.p1, rj.p2].some(function (uj) { return gj(uj.y) && hj(uj, qj); }) || [qj.p1, qj.p2].some(function (uj) { return gj(uj.y) && hj(uj, rj); })) return true;
if (!jj(qj, rj)) return false;
var sj = Math.min(ej(qj), ej(rj)), tj = Math.max(dj(qj), dj(rj)); return tj - sj <= Oi.vaoM && gj((sj + tj) / 2);
}
function lj(qj, rj) {
if (!Yi || !Si) return true;
var sj = rj || qj.p1, tj = [sj.x, sj.z], uj = Infinity; if (Si.pontoEmPol(tj, Yi)) return true;
Yi.forEach(function (vj, wj) { var xj = Yi[(wj + 1) % Yi.length], yj = xj[0] - vj[0], zj = xj[1] - vj[1], Aj = yj * yj + zj * zj, Bj = Aj ? Math.max(0, Math.min(1, ((tj[0] - vj[0]) * yj + (tj[1] - vj[1]) * zj) / Aj)) : 0; uj = Math.min(uj, Math.hypot(tj[0] - vj[0] - yj * Bj, tj[1] - vj[1] - zj * Bj)); });
if (uj > Oi.paredeM) return false;
if (Ui === undefined) { try { Ui = tb(Ji, Li); } catch (vj) { Ui = null; } }
return D(Ui && Ui.paredes).some(function (vj) { return D(vj.pts).length >= 3 && Si.pontoEmPol(tj, vj.pts); });
}
function mj(qj, rj) {
var sj = {}, tj; for (tj in qj.t) if (Object.prototype.hasOwnProperty.call(qj.t, tj)) sj[tj] = qj.t[tj];
function uj(vj) { return { x: vj.x, y: Math.max(qj.y0, Math.min(qj.y1, vj.y)), z: vj.z }; }
sj.p1 = uj(qj.t.p1); sj.p2 = uj(qj.t.p2); sj.inteiro = qj.t; sj.cortaBaixo = dj(qj.t) < qj.y0; sj.cortaCima = ej(qj.t) > qj.y1; if (rj) sj.passante = true; if (qj.externo) sj.externo = true;
return sj;
}
function nj(qj) {
if (!Yi || !Si) return null;
if (![qj.p1, qj.p2].some(function (Cj) { return gj(Cj.y) && Cj.x >= Qi.x0 - Ri && Cj.x <= Qi.x1 + Ri && Cj.z >= Qi.z0 - Ri && Cj.z <= Qi.z1 + Ri && lj(qj, Cj); })) return null;
var rj = 0, sj = 1, tj = qj.p2.x - qj.p1.x, uj = qj.p2.z - qj.p1.z, vj = true;
[[qj.p1.x, tj, Qi.x0 - Ri, Qi.x1 + Ri], [qj.p1.z, uj, Qi.z0 - Ri, Qi.z1 + Ri]].forEach(function (Cj) {
if (Math.abs(Cj[1]) < 1e-9) { if (Cj[0] < Cj[2] || Cj[0] > Cj[3]) vj = false; return; }
var Dj = (Cj[2] - Cj[0]) / Cj[1], Ej = (Cj[3] - Cj[0]) / Cj[1]; rj = Math.max(rj, Math.min(Dj, Ej)); sj = Math.min(sj, Math.max(Dj, Ej));
});
if (!vj || sj - rj <= 0 || Tf(qj.p1, qj.p2) * (sj - rj) < Oi.sobraM) return null;
function wj(Cj) { return { x: qj.p1.x + tj * Cj, y: qj.p1.y + (qj.p2.y - qj.p1.y) * Cj, z: qj.p1.z + uj * Cj }; }
var xj = {}, yj, zj = wj(rj), Aj = wj(sj), Bj = (zj.y + Aj.y) / 2; if (Bj < Vi - Pi || Bj >= Math.min(Wi, Xi)) return null;
for (yj in qj) if (Object.prototype.hasOwnProperty.call(qj, yj)) xj[yj] = qj[yj];
xj.p1 = zj; xj.p2 = Aj; xj.inteiro = qj; return xj;
}
function oj(qj, rj) {
while (qj.length && $i.length) {
var sj = qj.shift();
$i = $i.filter(function (tj) { if ((tj.soEixo && !jj(tj.t, sj)) || !kj(tj.t, sj)) return true; Zi[tj.t.id] = mj(tj, rj); qj.push(tj.t); return false; });
}
}
D(Mi && Mi.trechos).forEach(function (qj) {
var rj = (qj.p1.x + qj.p2.x) / 2, sj = (qj.p1.z + qj.p2.z) / 2, tj = Math.max(Qi.x0 - rj, rj - Qi.x1, Qi.z0 - sj, sj - Qi.z1), uj = dj(qj), vj = ej(qj), wj = fj(qj), xj = wj && (uj < Vi - Oi.sobraM || vj > Wi + Oi.sobraM);
if (qj.sistema !== "incendio" && !wj && tj > Ri) { var yj = nj(qj); if (yj) { Zi[qj.id] = yj; _i.push(qj); } return; }
if (qj.sistema === "incendio" || tj > (wj ? cj : Ri)) return;
if (tj <= Ri && !xj) { if ((uj + vj) / 2 >= Vi - Pi && (uj + vj) / 2 < Math.min(Wi, Xi)) { Zi[qj.id] = qj; _i.push(qj); } return; }
uj = Math.max(uj, Vi); vj = Math.min(vj, Wi);
if (vj - uj >= Oi.minM && (uj + vj) / 2 < Xi) $i.push({ t: qj, y0: uj, y1: vj, externo: tj > Ri, soEixo: !xj });
});
oj(_i, false);
$i = $i.filter(function (qj) { return !qj.externo; });
var pj = $i.filter(function (qj) { return qj.y1 - qj.y0 >= Oi.sobraM && lj(qj.t); });
$i = $i.filter(function (qj) { return pj.indexOf(qj) < 0; });
pj.forEach(function (qj) { Zi[qj.t.id] = mj(qj, true); });
oj(pj.map(function (qj) { return qj.t; }), true);
$i.forEach(function (qj) { aj[qj.t.id] = 1; });
D(Mi && Mi.trechos).forEach(function (qj) { if (Zi[qj.id]) bj.push(Zi[qj.id]); });
return { trs: bj, fora: aj };
}
function Je(Ji, Ki) {
var Li = Ki.fora, Mi = Object.keys(Li).length > 0, Ni = {}, Oi = {}, Pi = Object.keys(Li).map(function (Ti) { return "edit:" + Ti; });
D(Ki.trs).forEach(function (Ti) { if (Ti.externo) Ni[Ti.id] = 1; });
D(Ji && Ji.ligacoes).forEach(function (Ti) { if (Ti.tipo === "peca") (Oi[Ti.alvo] = Oi[Ti.alvo] || []).push(Ti.trecho); });
function Qi(Ti) { var Ui = D(Ti).filter(function (Vi) { return Vi != null; }); return Ui.length > 0 && Ui.every(function (Vi) { return Li[Vi] === 1; }); }
function Ri(Ti, Ui) { return Ui ? !Mi || !Qi(Ti) : D(Ti).some(function (Vi) { return Ni[Vi] === 1; }); }
var Si = { cx: function (Ti, Ui) { return Ri(Ti.ramos, Ui); }, ac: function (Ti, Ui) { return Ri([Ti.trecho, Ti.novoId], Ui); }, pc: function (Ti, Ui) { return Ri(Oi[Ti.id], Ui); }, uids: Pi };
if (Mi) {
D(Ji.conexoes).forEach(function (Ti) { if (!Si.cx(Ti, true)) Pi.push("edit:" + Ti.id); }); D(Ji.acessorios).forEach(function (Ti) { if (!Si.ac(Ti, true)) Pi.push("edit:" + Ti.id); }); D(Ji.pecas).forEach(function (Ti) { if (!Si.pc(Ti, true)) Pi.push("edit:" + Ti.id); });
}
return Si;
}
function Ke(Ji, Ki) {
var Li = { x0: Ji.x0, x1: Ji.x1, z0: Ji.z0, z1: Ji.z1 };
D(Ki).forEach(function (Mi) { if (Mi.externo) { Li.x0 = Math.min(Li.x0, Mi.p1.x); Li.x1 = Math.max(Li.x1, Mi.p1.x); Li.z0 = Math.min(Li.z0, Mi.p1.z); Li.z1 = Math.max(Li.z1, Mi.p1.z); } });
return Li;
}
function Le(Ji) { return Ji.grupo ? 0.12 : 0; }
function Me(Ji, Ki, Li) { return Ie(Ji, Ki, Li, Ji.redeTotal || Ji.rede, { folga: Le(Ji), teto: !!Ji.cortaY }).trs; }
function Ne(Ji, Ki, Li) {
var Mi = Ji.p2.x - Ji.p1.x, Ni = Ji.p2.z - Ji.p1.z, Oi = 0, Pi = 1, Qi = [[-Mi, Ji.p1.x - (Ki.x0 - Li)], [Mi, (Ki.x1 + Li) - Ji.p1.x], [-Ni, Ji.p1.z - (Ki.z0 - Li)], [Ni, (Ki.z1 + Li) - Ji.p1.z]];
for (var Ri = 0; Ri < 4; Ri++) { var Si = Qi[Ri][0], Ti = Qi[Ri][1]; if (Math.abs(Si) < 1e-12) { if (Ti < 0) return null; continue; } var Ui = Ti / Si; if (Si < 0) { if (Ui > Oi) Oi = Ui; } else if (Ui < Pi) Pi = Ui; }
if (Pi - Oi < 1e-6) return null;
function Vi(Wi) { return { x: Ji.p1.x + Mi * Wi, y: Ji.p1.y + (Ji.p2.y - Ji.p1.y) * Wi, z: Ji.p1.z + Ni * Wi }; }
return { a: Vi(Oi), b: Vi(Pi) };
}
function Oe(Ji) {
var Ki = Ji.slice().sort(function (Pi, Qi) { return Pi[0] - Qi[0] || Pi[1] - Qi[1]; });
if (Ki.length < 3) return Ki;
function Li(Pi, Qi, Ri) { return (Qi[0] - Pi[0]) * (Ri[1] - Pi[1]) - (Qi[1] - Pi[1]) * (Ri[0] - Pi[0]); }
var Mi = [], Ni = [], Oi;
for (Oi = 0; Oi < Ki.length; Oi++) { while (Mi.length >= 2 && Li(Mi[Mi.length - 2], Mi[Mi.length - 1], Ki[Oi]) <= 0) Mi.pop(); Mi.push(Ki[Oi]); }
for (Oi = Ki.length - 1; Oi >= 0; Oi--) { while (Ni.length >= 2 && Li(Ni[Ni.length - 2], Ni[Ni.length - 1], Ki[Oi]) <= 0) Ni.pop(); Ni.push(Ki[Oi]); }
Mi.pop(); Ni.pop(); return Mi.concat(Ni);
}
function Pe(Ji, Ki) {
if (Ki.length < 3) return false;
for (var Li = 0; Li < Ki.length; Li++) { var Mi = Ki[Li], Ni = Ki[(Li + 1) % Ki.length]; if ((Ni[0] - Mi[0]) * (Ji[1] - Mi[1]) - (Ni[1] - Mi[1]) * (Ji[0] - Mi[0]) < 0) return false; }
return true;
}
function Qe(Ji, Ki, Li, Mi, Ni) {
var Oi = Be(Mi), Pi = Oi.viewer, Qi = b.folgaAmb, Ri = b.recuoFrente, Si = { x0: Ki.x0, x1: Ki.x1, z0: Ki.z0, z1: Ki.z1 }, Ti = b.auto, Ui = x();
var Vi = Pi[0] > 0 ? Si.x0 - Qi : Si.x0 + Ri, Wi = Pi[0] > 0 ? Si.x1 - Ri : Si.x1 + Qi, Xi = Pi[2] > 0 ? Si.z0 - Qi : Si.z0 + Ri, Yi = Pi[2] > 0 ? Si.z1 - Ri : Si.z1 + Qi;
var Zi = [];
D(Ni).forEach(function (nj) {
var oj = Ne(nj, Si, Qi); if (!oj) return;
var pj = null; try { pj = Ui ? Ui.cotasTubo(nj.material, nj.dn) : null; } catch (qj) { pj = null; }
Zi.push({ id: nj.id, a: oj.a, b: oj.b, pa: Oi(oj.a), pb: Oi(oj.b), r: ((pj && pj.de > 0 ? pj.de : +nj.dn || 20) / 2000), L: Tf(oj.a, oj.b) });
});
var _i = [], $i = Ji.modelo && Ji.modelo.estado, aj = Li.base != null ? Li.base : Li.cota - b.cortePiso, bj = Li.sup != null ? Li.sup : Li.topo;
if ($i && typeof Ji.modelo.avaliarFam === "function") D($i.familias).forEach(function (nj) {
if (!(nj.x >= Si.x0 && nj.x <= Si.x1 && nj.z >= Si.z0 && nj.z <= Si.z1 && nj.y >= aj - g().K.tolPiso_m && nj.y < bj)) return;
var oj = null; try { oj = Ji.modelo.avaliarFam(nj.famId, nj.tipoId, nj.inst || {}); } catch (sj) { oj = null; }
if (!oj || !oj.ok) return;
var pj = [], qj = 0, rj = 0;
try { la(nj, oj, Oi.viewer).forEach(function (sj) { [sj[0], sj[1]].forEach(function (tj) { var uj = Oi({ x: tj[0], y: tj[1], z: tj[2] }); pj.push([uj.u, uj.v]); qj += uj.d; rj++; }); }); } catch (sj) { pj = []; }
if (pj.length >= 3 && rj) _i.push({ h: Oe(pj), d: qj / rj });
});
var cj = 0, dj = 0, ej = 0, fj = 0, gj = 0, hj = 0, ij = Pi[0] > 0 ? Si.x1 : Si.x0, jj = Pi[0] > 0 ? Si.x0 : Si.x1, kj = Pi[2] > 0 ? Si.z1 : Si.z0, lj = Pi[2] > 0 ? Si.z0 : Si.z1, mj = Ti.faixaParede;
Zi.forEach(function (nj, oj) {
var pj = Math.min(Ti.maxAmostras, Math.max(2, Math.ceil(nj.L / Ti.passo))), qj = nj.L / pj;
for (var rj = 0; rj < pj; rj++) {
var sj = (rj + 0.5) / pj, tj = { x: nj.a.x + (nj.b.x - nj.a.x) * sj, y: nj.a.y + (nj.b.y - nj.a.y) * sj, z: nj.a.z + (nj.b.z - nj.a.z) * sj }, uj = Oi(tj); cj += qj;
if (tj.y > Li.cota + Ti.acimaPiso) { hj += qj; if ((Math.abs(tj.x - ij) < mj || Math.abs(tj.z - kj) < mj) && Math.abs(tj.x - jj) >= mj && Math.abs(tj.z - lj) >= mj) gj += qj; }
if (tj.x < Vi || tj.x > Wi || tj.z < Xi || tj.z > Yi) { dj += qj; continue; }
var vj = false;
for (var wj = 0; wj < Zi.length && !vj; wj++) {
if (wj === oj) continue; var xj = Zi[wj];
var yj = [[nj.a, xj.a], [nj.a, xj.b], [nj.b, xj.a], [nj.b, xj.b]], zj = false;
yj.forEach(function (Jj) { if (Tf(Jj[0], Jj[1]) < 0.02 && Tf(tj, Jj[0]) < Ti.noRaio) zj = true; });
if (zj) continue;
var Aj = xj.pb.u - xj.pa.u, Bj = xj.pb.v - xj.pa.v, Cj = Aj * Aj + Bj * Bj, Dj = Cj > 1e-12 ? Math.max(0, Math.min(1, ((uj.u - xj.pa.u) * Aj + (uj.v - xj.pa.v) * Bj) / Cj)) : 0;
var Ej = xj.pa.u + Aj * Dj, Fj = xj.pa.v + Bj * Dj, Gj = Math.sqrt(Math.pow(uj.u - Ej, 2) + Math.pow(uj.v - Fj, 2)), Hj = xj.pa.d + (xj.pb.d - xj.pa.d) * Dj;
if (Gj < nj.r + xj.r && Hj > uj.d + (nj.r + xj.r) * 0.5) vj = true;
}
if (vj) { ej += qj; continue; }
for (var Ij = 0; Ij < _i.length; Ij++) if (uj.d < _i[Ij].d && Pe([uj.u, uj.v], _i[Ij].h)) { fj += qj * Ti.pesoLouca; break; }
}
});
return { nota: (hj > 0 ? Ti.pesoFrente * gj / hj : 0) + (cj > 0 ? Math.min(1, (dj + ej + fj) / cj) : 0), frente: hj > 0 ? gj / hj : 0, oculto: cj > 0 ? Math.min(1, (dj + ej + fj) / cj) : 0, fora: cj > 0 ? dj / cj : 0, tubo: cj > 0 ? ej / cj : 0, louca: cj > 0 ? fj / cj : 0, comprimento: cj };
}
function Re(Ji, Ki, Li) {
var Mi = Me(Ji, Ki, Li), Ni = [Li.cota, Ki.x0, Ki.x1, Ki.z0, Ki.z1, Mi.map(function (Qi) { return Qi.id; }).sort().join(",")].map(function (Qi) { return typeof Qi === "number" ? Math.round(Qi * 1000) : Qi; }).join("|");
if (Ee[Ni]) return Ee[Ni];
var Oi = {}, Pi = null;
b.auto.ordem.forEach(function (Qi) {
var Ri = Mi.length ? Qe(Ji, Ki, Li, Qi, Mi) : { nota: 0, oculto: 0, comprimento: 0 };
Oi[Qi] = Math.round(Ri.oculto * 1000) / 1000;
if (!Pi || Ri.nota < Pi.o.nota - b.auto.empate) Pi = { v: Qi, o: Ri };
});
return (Ee[Ni] = { vista: Pi.v, oculto: Pi.o.oculto, comprimento: Pi.o.comprimento, pontos: Oi });
}
function Se(Ji, Ki, Li) {
var Mi = Me(Ji, Ki, Li), Ni = Ji.modelo && Ji.modelo.estado; if (!Ni || !Mi.length) return null;
var Oi = db(Ni, Li), Pi = b.duasParedes, Qi = {};
["x0", "x1", "z0", "z1"].forEach(function ($i) {
var aj = $i.charAt(0) === "x", bj = $i.charAt(1) === "0" ? -1 : 1, cj = Ki[$i], dj = aj ? Ki.z0 : Ki.x0, ej = aj ? Ki.z1 : Ki.x1, fj = null;
Oi.forEach(function (hj) {
if (Math.abs(aj ? hj.u[0] : hj.u[1]) > Pi.paralela || hj.y1 < Li.cota + b.perspAlturaMinParede || Math.max(hj.y0, Li.cota) > Li.cota + b.perspAltura / 2) return;
var ij = aj ? hj.c[0] : hj.c[1], jj = aj ? hj.c[1] : hj.c[0], kj = (ij - cj) * bj, lj = Math.max(dj, jj - hj.L / 2), mj = Math.min(ej, jj + hj.L / 2);
if (kj < -b.perspBuscaDentro || kj > b.perspBuscaParede || mj - lj < (ej - dj) * b.perspCobreParede) return;
var nj = Math.abs(kj) - (mj - lj) / (ej - dj) * 0.3;
if (!fj || nj < fj.nota) fj = { cN: ij, meia: hj.esp / 2, eX: aj, i0: jj - hj.L / 2, i1: jj + hj.L / 2, nota: nj };
});
if (!fj) return;
function gj(hj, ij) { var jj = fj.eX ? hj.x : hj.z, kj = fj.eX ? hj.z : hj.x; return Math.abs(jj - fj.cN) <= fj.meia + ij && kj >= fj.i0 - ij && kj <= fj.i1 + ij; }
fj.tubo = 0; fj.loucas = 0; fj.vaos = 0;
Mi.forEach(function (hj) {
var ij = Tf(hj.p1, hj.p2), jj = Math.max(1, Math.ceil(ij / Pi.passo));
for (var kj = 0; kj < jj; kj++) {
var lj = (kj + 0.5) / jj, mj = { x: hj.p1.x + (hj.p2.x - hj.p1.x) * lj, y: hj.p1.y + (hj.p2.y - hj.p1.y) * lj, z: hj.p1.z + (hj.p2.z - hj.p1.z) * lj };
if (mj.y > Li.cota && mj.x >= Ki.x0 - Pi.tubo && mj.x <= Ki.x1 + Pi.tubo && mj.z >= Ki.z0 - Pi.tubo && mj.z <= Ki.z1 + Pi.tubo && gj(mj, Pi.tubo)) fj.tubo += ij / jj;
}
});
D(Ni.familias).forEach(function (hj) {
if (!(hj.y >= Li.cota - g().K.tolPiso_m && hj.y < Li.topo)) return;
var ij = E(hj.famId);
if (/porta|janela|esquadria/.test(ij)) { if (gj(hj, Pi.vao)) fj.vaos += /janela/.test(ij) ? 2 : 1; }
else if (Lb.test(ij) && hj.x >= Ki.x0 && hj.x <= Ki.x1 && hj.z >= Ki.z0 && hj.z <= Ki.z1 && gj(hj, Pi.louca)) fj.loucas++;
});
Qi[$i] = fj;
});
var Ri = Object.keys(Qi); if (!Ri.length) return null;
function Si($i) { var aj = Qi[$i]; return aj.tubo + aj.loucas * Pi.pesoLouca; }
Ri.sort(function ($i, aj) { return Si(aj) - Si($i) || Qi[$i].vaos - Qi[aj].vaos; });
var Ti = Ri[0];
var Ui = Ri.filter(function ($i) { return $i.charAt(0) !== Ti.charAt(0); }).sort(function ($i, aj) {
var bj = Qi[$i].tubo >= Pi.minTubo ? Qi[$i].tubo : 0, cj = Qi[aj].tubo >= Pi.minTubo ? Qi[aj].tubo : 0;
return cj - bj || Qi[$i].vaos - Qi[aj].vaos || Qi[aj].loucas - Qi[$i].loucas;
})[0] || null;
var Vi = (Ki.x0 + Ki.x1) / 2, Wi = (Ki.z0 + Ki.z1) / 2;
function Xi($i, aj) { var bj = aj.charAt(0) === "x" ? { x: Ki[aj], y: 0, z: Wi } : { x: Vi, y: 0, z: Ki[aj] }; return $i(bj).d < $i({ x: Vi, y: 0, z: Wi }).d - 1e-9; }
var Yi = b.auto.ordem.filter(function ($i) { var aj = Be($i); return Xi(aj, Ti) && (!Ui || Xi(aj, Ui)); }), Zi = null;
if (!Yi.length) return null;
if (Yi.length === 1) Zi = Yi[0];
else { var _i = Infinity; Yi.forEach(function ($i) { var aj = Qe(Ji, Ki, Li, $i, Mi); if (aj.nota < _i) { _i = aj.nota; Zi = $i; } }); }
return { vista: Zi, paredes: Ui ? [Ti, Ui] : [Ti], lados: Qi };
}
function Te(Ji, Ki, Li) {
var Mi = null, Ni = (Ji.cfg && Ji.cfg.perspectiva && Ji.cfg.perspectiva.vista) || "SE";
var Oi = Ji.chaveVista || (v() ? v().chaveVista(Ki, Ji.grupo, Li) : ""), Pi = Fe && Fe.vistas && Oi ? Fe.vistas[Oi] || null : null, Qi = Pi && Pi.cam ? v().anguloDe(Pi.cam) : null;
if (Qi != null) Ni = Pi.cam.az != null ? "A" + Pi.cam.az : Pi.cam.vista;
else if (!Ji.vistaForcada && Ji.cfg && Ji.cfg.perspectiva && Ji.cfg.perspectiva.auto === true) { Mi = Se(Ji, Ki, Li) || Re(Ji, Ki, Li); Ni = Mi.vista; }
var Ri = Ji.modelo.estado, Si = n(), Ti = x(), Ui = Qi != null ? Ni : (Ji.vistaForcada || Ni), Vi = Be(Ui);
var Wi = { x0: Ki.x0, x1: Ki.x1, z0: Ki.z0, z1: Ki.z1 }, Xi = g().K, Yi = { x0: Ki.x0, x1: Ki.x1, z0: Ki.z0, z1: Ki.z1 };
if (Pi && Pi.crop) { var Zi = Pi.crop; if (Zi.x0 != null) Wi.x0 = Zi.x0; if (Zi.x1 != null) Wi.x1 = Zi.x1; if (Zi.z0 != null) Wi.z0 = Zi.z0; if (Zi.z1 != null) Wi.z1 = Zi.z1; }
function _i(Gj, Hj) { Hj = Hj || (Ji.grupo ? 0.12 : 0); return Gj.x >= Wi.x0 - Hj && Gj.x <= Wi.x1 + Hj && Gj.z >= Wi.z0 - Hj && Gj.z <= Wi.z1 + Hj; }
var $i = Li.base != null ? Li.base : Li.cota - b.cortePiso, aj = Li.sup != null ? Li.sup : Li.topo;
var bj = Ie(Ji, Ki, Li, Ji.rede, { caixa: Wi, folga: Le(Ji), teto: !!Ji.cortaY, perto: !(Pi && Pi.crop) }), cj = bj.trs, dj = Je(Ji.rede, bj), ej = Ke(Wi, cj);
if (!cj.length) return null;
var fj = []; cj.forEach(function (Gj) { fj.push(Gj.p1.y, Gj.p2.y); });
var gj = Math.min(Li.cota - b.perspFundo, Math.min.apply(null, fj)), hj = Math.max.apply(null, fj);
var ij = Li.cota + b.perspAltura; db(Ri, Li).forEach(function (Gj) { if (Ce(Gj, Wi)) ij = Math.max(ij, Math.min(Gj.y1, Li.cota + b.perspAlturaMax)); });
if (isFinite(Li.topo)) ij = Math.min(ij, Math.max(Li.topo - b.perspTopo, Li.cota + b.perspAltura));
var jj = ij;
if (!Ji.cortaY) D(Ji.rede.pecas).forEach(function (Gj) { if (/terminal/.test(E(Gj.peca)) && _i(Gj) && Gj.y >= $i && Gj.y < aj && Gj.y > ij && Gj.y <= ij + b.perspTerminal) ij = Gj.y; });
hj = Math.min(hj, ij);
if (Ji.cortaY) hj = Math.min(hj, Li.cota + Ji.cortaY);
Yi.y0 = gj; Yi.y1 = hj;
if (Pi && Pi.crop) { if (Pi.crop.y0 != null) gj = Pi.crop.y0; if (Pi.crop.y1 != null) hj = Pi.crop.y1; }
function kj(Gj) { return Gj === "ventilacao" || (Pi && Pi.crop && Pi.crop.y1 != null) ? hj : Math.min(hj, jj); }
if (Oi) He[Oi] = { chave: Oi, vista: Ui, caixaAuto: Yi, caixa: { x0: Wi.x0, x1: Wi.x1, z0: Wi.z0, z1: Wi.z1, y0: gj, y1: hj }, ajustada: !!Pi, pav: E(Li && Li.nome) };
var lj = [], mj = [], nj = [], oj = [], pj = Vi({ x: (Wi.x0 + Wi.x1) / 2, y: 0, z: (Wi.z0 + Wi.z1) / 2 }).d;
var qj = [];
[{ k: "x0", ax: "x", v: Wi.x0, z: (Wi.z0 + Wi.z1) / 2 }, { k: "x1", ax: "x", v: Wi.x1, z: (Wi.z0 + Wi.z1) / 2 }, { k: "z0", ax: "z", v: Wi.z0, x: (Wi.x0 + Wi.x1) / 2 }, { k: "z1", ax: "z", v: Wi.z1, x: (Wi.x0 + Wi.x1) / 2 }].forEach(function (Gj) {
var Hj = Gj.ax === "x" ? { x: Gj.v, y: 0, z: Gj.z } : { x: Gj.x, y: 0, z: Gj.v }; if (Vi(Hj).d < pj - 1e-9) qj.push(Gj);
});
function rj(Gj, Hj) {
var Ij = (Hj.esp || 0.15) + 0.1, Jj = Math.abs(Gj.a[1] - Gj.b[1]) < 1e-3, Kj = Math.abs(Gj.a[0] - Gj.b[0]) < 1e-3;
if (!Jj && !Kj) return null;
for (var Lj = 0; Lj < qj.length; Lj++) {
var Mj = qj[Lj];
if (Mj.ax === "x" && Kj && Math.abs(Gj.a[0] - Mj.v) <= Ij) return Mj.k;
if (Mj.ax === "z" && Jj && Math.abs(Gj.a[1] - Mj.v) <= Ij) return Mj.k;
}
return false;
}
db(Ri, Li).forEach(function (Gj) {
var Hj = Ce(Gj, { x0: Wi.x0 - Gj.esp, x1: Wi.x1 + Gj.esp, z0: Wi.z0 - Gj.esp, z1: Wi.z1 + Gj.esp }); if (!Hj) return;
if (Math.max(Gj.y0, Li.cota) >= Math.min(Gj.y1, hj + b.perspTopo) - 0.1) return;
if (Vi({ x: (Hj.a[0] + Hj.b[0]) / 2, y: 0, z: (Hj.a[1] + Hj.b[1]) / 2 }).d > pj + b.perspFrente) return;
var Ij = rj(Hj, Gj);
if (Ij === false) return;
if (Ij) { if (lj.indexOf(Ij) < 0) lj.push(Ij); }
var Jj = Gj.esp / 2, Kj = [[Hj.a[0] - Gj.n[0] * Jj, Hj.a[1] - Gj.n[1] * Jj], [Hj.b[0] - Gj.n[0] * Jj, Hj.b[1] - Gj.n[1] * Jj], [Hj.b[0] + Gj.n[0] * Jj, Hj.b[1] + Gj.n[1] * Jj], [Hj.a[0] + Gj.n[0] * Jj, Hj.a[1] + Gj.n[1] * Jj]];
mj.push({ pl: Kj, y0: Math.max(Gj.y0, Li.cota), y1: Math.min(Gj.y1, hj + b.perspTopo), lado: Ij });
});
var sj = { x0: Wi.x0, x1: Wi.x1, z0: Wi.z0, z1: Wi.z1 };
if (!(Pi && Pi.crop)) qj.forEach(function (Gj) {
if (lj.indexOf(Gj.k) >= 0) return;
var Hj = Gj.ax === "x", Ij = Gj.k.charAt(1) === "0" ? -1 : 1, Jj = Hj ? Wi.z0 : Wi.x0, Kj = Hj ? Wi.z1 : Wi.x1, Lj = null;
db(Ri, Li).forEach(function (Vj) {
if (Math.abs(Hj ? Vj.u[0] : Vj.u[1]) > 0.02 || Math.max(Vj.y0, Li.cota) >= Math.min(Vj.y1, hj + b.perspTopo) - 0.1 || Vj.y1 < Li.cota + b.perspAlturaMinParede) return;
var Wj = Hj ? Vj.c[0] : Vj.c[1], Xj = Hj ? Vj.c[1] : Vj.c[0], Yj = (Wj - Gj.v) * Ij, Zj = Math.max(Jj, Xj - Vj.L / 2), _j = Math.min(Kj, Xj + Vj.L / 2);
if (Yj < -b.perspBuscaDentro || Yj > b.perspBuscaParede || _j - Zj < (Kj - Jj) * b.perspCobreParede) return;
var $j = Math.abs(Yj) - (_j - Zj) / (Kj - Jj) * 0.3;
if (!Lj || $j < Lj.nota) Lj = { w: Vj, i0: Zj, i1: _j, cN: Wj, nota: $j };
});
if (!Lj) return;
var Mj = Lj.w, Nj = Mj.esp / 2, Oj = Lj.cN - Nj, Pj = Lj.cN + Nj, Qj = Lj.i0, Rj = Lj.i1;
var Sj = Hj ? [[Oj, Qj], [Pj, Qj], [Pj, Rj], [Oj, Rj]] : [[Qj, Oj], [Rj, Oj], [Rj, Pj], [Qj, Pj]], Tj = Math.max(Mj.y0, Li.cota), Uj = Math.min(Mj.y1, hj + b.perspTopo);
mj.push({ pl: Sj, y0: Tj, y1: Uj, lado: Gj.k }); lj.push(Gj.k); sj[Gj.k] = Lj.cN;
});
var tj = {};
if (Ba()) {
var uj = cj.filter(function (Gj) { return Math.abs(Gj.p1.y - Gj.p2.y) > 0.3 && Math.abs(Gj.p1.x - Gj.p2.x) + Math.abs(Gj.p1.z - Gj.p2.z) < 0.05; }), vj = db(Ri, Li).map(function (Gj) { return Gj.pts; });
mj = Ba().quinaIso(Ba().cobrirTubos(mj, uj.map(function (Gj) { return { x: Gj.p1.x, z: Gj.p1.z, de: (+Gj.dn || 50) / 1000 }; }), function (Gj, Hj) { return vj.some(function (Ij) { return Ba().distPol([Gj, Hj], Ij) <= 0.01; }); }));
uj.forEach(function (Gj) { if (Ba().porFora(mj, Gj.p1.x, Gj.p1.z)) tj[Gj.id] = 1; });
}
mj.forEach(function (Gj) { De(Gj.pl, Gj.y0, Gj.y1, Vi).forEach(function (Hj) { nj.push(Hj); }); });
var wj = [[sj.x0, sj.z0], [sj.x1, sj.z0], [sj.x1, sj.z1], [sj.x0, sj.z1]].map(function (Gj) { return Vi({ x: Gj[0], y: Li.cota, z: Gj[1] }); });
var xj = [];
var yj = va(Ji.redeTotal || Ji.rede);
try { xj = wa(Ri, Ji.modelo.avaliarFam, Vi.viewer, function (Gj) { return yj(Gj) && _i(Gj) && Gj.y >= $i - Xi.tolPiso_m && Gj.y < aj && !ma(Gj.famId, Ji.grupo); }, Ji.grupo); } catch (Gj) { xj = []; }
if (Ji.grupo) xj = xj.filter(function (Gj) { return Gj[0][1] <= hj + 0.5 && Gj[1][1] <= hj + 0.5; });
var zj = D(Ri.familias).filter(function (Gj) { return yj(Gj) && _i(Gj) && !/porta|janela|esquadria/.test(E(Gj.famId)); }).map(function (Gj) { return String(Gj.id); });
var Aj = [];
if (Ve) {
try { Aj = ta(Ri, Ji.modelo.avaliarFam, Vi.viewer, function (Gj) { return yj(Gj) && _i(Gj) && Gj.y >= $i - Xi.tolPiso_m && Gj.y < aj && !ma(Gj.famId, Ji.grupo); }, Ji.grupo, Ji.grupo ? hj + 0.5 : Infinity); } catch (Gj) { Aj = []; }
mj.forEach(function (Gj) { ua(Gj).forEach(function (Hj) { Aj.push(Hj); }); });
var Bj = [[sj.x0, sj.z0], [sj.x1, sj.z0], [sj.x1, sj.z1], [sj.x0, sj.z1]], Cj = [], Dj = [];
Bj.forEach(function (Gj, Hj) { var Ij = Bj[(Hj + 1) % 4]; Cj.push(ra(Gj[0]), ra(Li.cota), ra(Gj[1])); Dj.push(ra(Gj[0]), ra(Li.cota), ra(Gj[1]), ra(Ij[0]), ra(Li.cota), ra(Ij[1])); });
Aj.push({ tipo: "piso", pos: Cj, idx: [0, 1, 2, 0, 2, 3], linhas: Dj });
}
cj.forEach(function (Gj) {
var Hj = null; try { Hj = Ti ? Ti.cotasTubo(Gj.material, Gj.dn) : null; } catch ($j) { Hj = null; }
var Ij = Gj.p2.x - Gj.p1.x, Jj = Gj.p2.z - Gj.p1.z, Kj = 0, Lj = 1, Mj = b.folgaAmb, Nj = [[-Ij, Gj.p1.x - (ej.x0 - Mj)], [Ij, (ej.x1 + Mj) - Gj.p1.x], [-Jj, Gj.p1.z - (ej.z0 - Mj)], [Jj, (ej.z1 + Mj) - Gj.p1.z]];
for (var Oj = 0; Oj < 4; Oj++) { var Pj = Nj[Oj][0], Qj = Nj[Oj][1]; if (Math.abs(Pj) < 1e-12) continue; var Rj = Qj / Pj; if (Pj < 0) { if (Rj > Kj) Kj = Rj; } else if (Rj < Lj) Lj = Rj; }
if (Lj - Kj < 1e-6) return;
function Sj($j) { return { x: Gj.p1.x + Ij * $j, y: Gj.p1.y + (Gj.p2.y - Gj.p1.y) * $j, z: Gj.p1.z + Jj * $j }; }
var Tj = Sj(Kj), Uj = Sj(Lj);
var Vj = kj(Gj.sistema); if (Math.min(Tj.y, Uj.y) > Vj + Xi.tolPiso_m) return;
var Wj = { x: Tj.x, y: Math.min(Tj.y, Vj), z: Tj.z }, Xj = { x: Uj.x, y: Math.min(Uj.y, Vj), z: Uj.z }, Yj = !!Gj.cortaCima || Tj.y > Vj + Xi.tolPiso_m || Uj.y > Vj + Xi.tolPiso_m;
var Zj = Vi(Wj), _j = Vi(Xj);
oj.push({ tipo: "tubo", t: Gj, a: Zj, b: _j, q1: Wj, q2: Xj, ta: Kj, tb: Lj, cortado: Yj, cortadoBaixo: !!Gj.cortaBaixo, de: (Hj && Hj.de > 0 ? Hj.de : +Gj.dn || 20) / 1000, d: (Zj.d + _j.d) / 2 });
});
D(Ji.rede.conexoes).forEach(function (Gj) {
if (Gj.y < $i || Gj.y >= aj || Gj.y > kj(Gj.sistema) + Xi.tolPiso_m || Gj.sistema === "incendio" || !dj.cx(Gj, _i(Gj))) return;
var Hj = null; try { Hj = Ti ? Ti.cotasConexao(Gj.material, Gj.tipo, Gj.dn) : null; } catch (Jj) { Hj = null; }
var Ij = Vi(Gj); oj.push({ tipo: "conexao", p: Ij, cx: Gj, r: (Hj && Hj.od > 0 ? Hj.od : (+Gj.dn || 20) * b.perspOd) / 2000, d: Ij.d + b.perspFrente });
});
D(Ji.rede.pecas).forEach(function (Gj) {
if (Gj.y < $i || Gj.y >= aj || !dj.pc(Gj, _i(Gj))) return;
if (Ji.cortaY && Gj.y > hj + Xi.tolPiso_m) return;
var Hj = Si.PECAS[Gj.peca] || {}, Ij = Hj.forma === "caixa" ? (Hj.w || b.perspPeca * 2) / 2 : (Hj.r || b.perspPeca), Jj = Hj.forma === "caixa" ? (Hj.d || b.perspPeca * 2) / 2 : (Hj.r || b.perspPeca);
var Kj = [[Gj.x - Ij, Gj.z - Jj], [Gj.x + Ij, Gj.z - Jj], [Gj.x + Ij, Gj.z + Jj], [Gj.x - Ij, Gj.z + Jj]], Lj = [];
for (var Mj = 1; Mj < b.perspGrade; Mj++) { var Nj = -Ij + 2 * Ij * Mj / b.perspGrade, Oj = -Jj + 2 * Jj * Mj / b.perspGrade; Lj.push([Vi({ x: Gj.x + Nj, y: Gj.y, z: Gj.z - Jj }), Vi({ x: Gj.x + Nj, y: Gj.y, z: Gj.z + Jj })], [Vi({ x: Gj.x - Ij, y: Gj.y, z: Gj.z + Oj }), Vi({ x: Gj.x + Ij, y: Gj.y, z: Gj.z + Oj })]); }
oj.push({ tipo: "peca", pts: Kj.map(function (Pj) { return Vi({ x: Pj[0], y: Gj.y, z: Pj[1] }); }), grade: Lj, d: Vi(Gj).d + b.perspFrente, k: Gj });
});
var Ej = D(Ji.rede.ligacoes).filter(function (Gj) { return Gj.tipo === "aparelho" && _i(Gj) && Gj.y >= $i && Gj.y < aj; });
var Fj = D(Ji.rede.acessorios).filter(function (Gj) { return Gj.centro && Gj.centro.y >= $i && Gj.centro.y < aj && dj.ac(Gj, _i(Gj.centro)); });
return { esconder: dj.uids, idsLouca: zj, auto: Mi, paredesIso: lj, dCentro: pj, faces: nj, piso: wj, itens: oj, loucas: xj, trs: cj, pontos: Ej, acess: Fj, P: Vi, vista: Ui, vistaNome: /^A/.test(Ui) ? "órbita " + Ui.slice(1) + "°" : Ui, pv: Li, b: Wi, yB: gj, yT: hj, par3d: mj, porFora: tj, volumes: Aj, linhas: Bb(Ji), chave: Oi, ajuste: Pi, grupo: Ji.grupo ? String(Ji.grupo.id) : null };
}
function Ue(Ji, Ki) {
var Li = {}; D(Ki.trechos).forEach(function (aj) { Li[aj] = 1; });
var Mi = D(Ji.rede.trechos).filter(function (aj) { return Li[aj.id]; });
if (!Mi.length) return null;
var Ni = [], Oi = [], Pi = [], Qi = {}; Mi.forEach(function (aj) { Ni.push(aj.p1.x, aj.p2.x); Oi.push(aj.p1.z, aj.p2.z); Pi.push(aj.p1.y, aj.p2.y); Qi[aj.sistema] = 1; });
var Ri = b.folgaAmb, Si = { x0: Math.min.apply(null, Ni) - Ri, x1: Math.max.apply(null, Ni) + Ri, z0: Math.min.apply(null, Oi) - Ri, z1: Math.max.apply(null, Oi) + Ri };
var Ti = Math.min.apply(null, Pi), Ui = Math.max.apply(null, Pi), Vi = null;
D(Ji.pavs).forEach(function (aj) { if (aj.cota <= Ti + b.cortePiso && (!Vi || aj.cota > Vi.cota)) Vi = aj; });
Vi = Vi || D(Ji.pavs)[0] || { nome: "", cota: 0 };
var Wi = {}; for (var Xi in Vi) if (Object.prototype.hasOwnProperty.call(Vi, Xi)) Wi[Xi] = Vi[Xi];
Wi.base = Ti - b.cortePiso; Wi.sup = Ui + b.cortePiso;
var Yi = {}; for (var Zi in Ji.rede) if (Object.prototype.hasOwnProperty.call(Ji.rede, Zi)) Yi[Zi] = Ji.rede[Zi];
Yi.trechos = Mi;
Yi.conexoes = D(Ji.rede.conexoes).filter(function (aj) { return Qi[aj.sistema]; });
Yi.pecas = D(Ji.rede.pecas).filter(function (aj) { return !aj.sistema || Qi[aj.sistema]; });
Yi.ligacoes = D(Ji.rede.ligacoes).filter(function (aj) { return Li[aj.trecho]; });
Yi.acessorios = D(Ji.rede.acessorios).filter(function (aj) { return !aj.sistema || Qi[aj.sistema]; });
var _i = {}; for (var $i in Ji) if (Object.prototype.hasOwnProperty.call(Ji, $i)) _i[$i] = Ji[$i];
_i.rede = Yi; _i.redeTotal = Ji.redeTotal || Ji.rede;
if (v()) _i.chaveVista = v().chaveIso(Ki.titulo);
return Te(_i, Si, Wi);
}
var Ve = null, We = null;
var Xe = null;
function Ye(Ji, Ki, Li) {
var Mi = { sis: {}, cx: {}, pecas: {}, acess: {}, fam: {}, prum: {} };
D(Ji && Ji.trechos).forEach(function (Oi) { Mi.sis[Oi.sistema] = 1; });
D(Ji && Ji.conexoes).forEach(function (Oi) { Mi.cx[E(Oi.tipo)] = 1; });
D(Ji && Ji.pecas).forEach(function (Oi) { Mi.pecas[E(Oi.peca)] = 1; if (E(Oi.peca) === "caixa_inspecao") Mi[Oi.tipoCaixa === "tigre" ? "cxTigre" : "cxOutra"] = 1; if (/^(cap|plugue|tampao)/.test(E(Oi.peca))) Mi.cx.cap = 1; });
D(Ji && Ji.acessorios).forEach(function (Oi) { Mi.acess[E(Oi.acessorio)] = 1; });
D(Ki && Ki.estado && Ki.estado.familias).forEach(function (Oi) { Mi.fam[E(Oi.famId)] = 1; });
try { var Ni = d("HidPrumadas", "./hidprumadas.js"); if (Ni && Ni.nomear) Ni.nomear(Ki && Ki.estado, null, {}).lista.forEach(function (Oi) { Mi.prum[Oi.prefixo] = 1; }); } catch (Oi) { }
if (Li && Li.tq && Object.keys(Li.tq).length) Mi.prum.TQ = 1;
Mi.mudaDN = m(Li);
return Mi;
}
function Ze(Ji) {
var Ki = Xe; if (!Ki) return true;
var Li = function () { for (var Ni = 0; Ni < arguments.length; Ni++) if (Ki.cx[arguments[Ni]]) return true; return false; };
var Mi = /^sis:(.+)$/.exec(Ji); if (Mi) return !!Ki.sis[Mi[1]];
switch (Ji) {
case "linhaVE": return !!Ki.sis.ventilacao;
case "rg": return !!Ki.acess.registro_gaveta; case "rp": return !!Ki.acess.registro_pressao;
case "registro": return !!(Ki.acess.registro_esfera || Ki.acess.valvula_retencao);
case "hm": return !!Ki.fam["hid-hidrometro"];
case "cx:joelho90": return Li("joelho90", "joelho45"); case "cx:curva90": return Li("curva90", "curva45");
case "cx:te": return Li("te", "te_reducao", "te_inspecao"); case "cx:juncao": return Li("juncao", "juncao_reducao");
case "cx:luva": return Li("luva", "uniao"); case "cx:reducao": return Li("reducao", "juncao_reducao", "te_reducao");
case "cx:cap": return Li("cap"); case "cx:curva_transposicao": return Li("curva_transposicao");
case "caixa": return Object.keys(Ki.pecas).length > 0;
case "balao": return Object.keys(Ki.prum).length > 0;
default: return true;
}
}
function _e(Ji) {
var Ki = { u0: Infinity, u1: -Infinity, v0: Infinity, v1: -Infinity };
function Li(Mi) { if (Mi.u < Ki.u0) Ki.u0 = Mi.u; if (Mi.u > Ki.u1) Ki.u1 = Mi.u; if (Mi.v < Ki.v0) Ki.v0 = Mi.v; if (Mi.v > Ki.v1) Ki.v1 = Mi.v; }
Ji.faces.forEach(function (Mi) { Mi.pts.forEach(Li); }); Ji.piso.forEach(Li);
Ji.itens.forEach(function (Mi) { if (Mi.pts) Mi.pts.forEach(Li); if (Mi.a) { Li(Mi.a); Li(Mi.b); } if (Mi.p) Li(Mi.p); });
Ji.loucas.forEach(function (Mi) { Li(Ji.P({ x: Mi[0][0], y: Mi[0][1], z: Mi[0][2] })); Li(Ji.P({ x: Mi[1][0], y: Mi[1][1], z: Mi[1][2] })); });
return Ki;
}
function $e(Ji, Ki) {
var Li = {};
["AF", "AQ", "ES", "VE", "AP"].forEach(function (Mi) { var Ni = parseInt(String(Ji[Mi]).slice(1), 16); Li[Mi] = "#" + [16, 8, 0].map(function (Oi) { var Pi = Math.round(((Ni >> Oi) & 255) * Ki); return (Pi < 16 ? "0" : "") + Pi.toString(16); }).join(""); });
return Li;
}
function af(Ji) { var Ki = {}; D(Ji).forEach(function (Li) { Ki[Li.sistema] = 1; }); if (Ki.esgoto) Ki.ventilacao = 1; return Object.keys(Ki).sort(); }
function bf(Ji, Ki, Li, Mi, Ni, Oi, Pi) {
if (!Ve || !Li || !Li.length) return null;
var Qi = []; Li.forEach(function (bj) { Qi.push(bj.p1.y, bj.p2.y); });
var Ri = Math.min(Mi.cota, Math.min.apply(null, Qi)) - b.fotoPlanta.abaixo;
if (Mi.base != null && isFinite(Mi.base)) Ri = Math.max(Ri, Mi.base);
var Si = Math.min(Math.max.apply(null, Qi) + b.fotoPlanta.acima, Mi.cota + b.fotoPlanta.teto);
var Ti = Ni.x0 / Oi, Ui = Ni.x1 / Oi, Vi = Ni.y0 / Oi, Wi = Ni.y1 / Oi, Xi = { x: (Ti + Ui) / 2, y: (Ri + Si) / 2, z: (Vi + Wi) / 2 };
var Yi = /^agua/.test(String(Ki)) ? ["agua"] : Ki === "esgoto" || Ki === "ventilacao" ? ["esgoto"] : ["agua", "esgoto"];
var Zi = null; try { Zi = Ve({ cores: b.cor, linhas: Bb(Ji), foco: Yi, soSistema: !!Ji.grupo, soInstalacao: !(Pi && Pi.reservTransl), sistemas: af(Li), loucasTransl: true, reservTransl: !!(Pi && Pi.reservTransl), ocultar: Pi && D(Pi.ocultar).length ? { cats: [], discs: [], uids: Pi.ocultar } : undefined, pisoOp: b.pisoOp, pecaOp: b.pecaOp, R: [Oi, 0, 0], U: [0, 0, -Oi], V: [0, 1, 0], T: [Xi.x, Xi.y, Xi.z], uT: Xi.x * Oi, vT: Xi.z * Oi, u0: Ni.x0, u1: Ni.x1, v0: Ni.y0, v1: Ni.y1,
largura: Math.min(4096, Math.round((Ni.x1 - Ni.x0) * b.fotoPlanta.pxMm)), min: [Ti - 0.05, Ri, Vi - 0.05], max: [Ui + 0.05, Si, Wi + 0.05] }); } catch (bj) { Zi = null; }
if (!Zi || !Zi.ok || !Zi.url) return null;
var _i = String(Zi.url).replace(/^data:image\/jpeg;base64,/, ""), $i = typeof atob === "function" ? atob(_i) : (typeof Buffer !== "undefined" ? Buffer.from(_i, "base64").toString("binary") : null);
if (!$i) return null;
We = We || {}; var aj = "f" + (Object.keys(We).length + 1);
We[aj] = { jpeg: $i, pxW: Zi.w, pxH: Zi.h };
return { key: aj, href: Zi.url };
}
function cf(Ji, Ki) {
var Li = Ji.slice();
function Mi(Ni, Oi, Pi) {
var Qi = [];
for (var Ri = 0; Ri < Ni.length; Ri++) {
var Si = Ni[Ri], Ti = Ni[(Ri + 1) % Ni.length], Ui = Oi(Si), Vi = Oi(Ti);
if (Ui) Qi.push(Si);
if (Ui !== Vi) Qi.push(Pi(Si, Ti));
}
return Qi;
}
Li = Mi(Li, function (Ni) { return Ni[0] >= Ki.x0; }, function (Ni, Oi) { var Pi = (Ki.x0 - Ni[0]) / (Oi[0] - Ni[0]); return [Ki.x0, Ni[1] + Pi * (Oi[1] - Ni[1])]; });
if (Li.length) Li = Mi(Li, function (Ni) { return Ni[0] <= Ki.x1; }, function (Ni, Oi) { var Pi = (Ki.x1 - Ni[0]) / (Oi[0] - Ni[0]); return [Ki.x1, Ni[1] + Pi * (Oi[1] - Ni[1])]; });
if (Li.length) Li = Mi(Li, function (Ni) { return Ni[1] >= Ki.z0; }, function (Ni, Oi) { var Pi = (Ki.z0 - Ni[1]) / (Oi[1] - Ni[1]); return [Ni[0] + Pi * (Oi[0] - Ni[0]), Ki.z0]; });
if (Li.length) Li = Mi(Li, function (Ni) { return Ni[1] <= Ki.z1; }, function (Ni, Oi) { var Pi = (Ki.z1 - Ni[1]) / (Oi[1] - Ni[1]); return [Ni[0] + Pi * (Oi[0] - Ni[0]), Ki.z1]; });
return Li;
}
function df(Ji, Ki, Li) {
if (!Ki || Ki.length < 3) return;
var Mi = Math.SQRT1_2, Ni = -Math.SQRT1_2, Oi = -Ni, Pi = Mi, Qi = Ki.map(function ($i) { return $i[0] * Oi + $i[1] * Pi; });
var Ri = Math.min.apply(null, Qi), Si = Math.max.apply(null, Qi);
for (var Ti = Math.ceil(Ri / Li) * Li; Ti < Si; Ti += Li) {
var Ui = [];
for (var Vi = 0; Vi < Ki.length; Vi++) { var Wi = Ki[Vi], Xi = Ki[(Vi + 1) % Ki.length], Yi = Qi[Vi], Zi = Qi[(Vi + 1) % Ki.length]; if ((Yi - Ti) * (Zi - Ti) < 0) { var _i = (Ti - Yi) / (Zi - Yi); Ui.push([Wi[0] + (Xi[0] - Wi[0]) * _i, Wi[1] + (Xi[1] - Wi[1]) * _i]); } }
if (Ui.length >= 2) Ji.add('<line x1="' + G(Ui[0][0]) + '" y1="' + G(Ui[0][1]) + '" x2="' + G(Ui[1][0]) + '" y2="' + G(Ui[1][1]) + '" stroke="#aaaaaa" stroke-width="0.09" data-cam="HID-CONTEXTO"/>');
}
}
function ef(Ji) {
if (!Ve || !Ji || !Ji.P) return null;
var Ki = Ji.P, Li = Ki({ x: 0, y: 0, z: 0 }), Mi = Ki({ x: 1, y: 0, z: 0 }), Ni = Ki({ x: 0, y: 1, z: 0 }), Oi = Ki({ x: 0, y: 0, z: 1 });
var Pi = [Mi.u - Li.u, Ni.u - Li.u, Oi.u - Li.u], Qi = [-(Mi.v - Li.v), -(Ni.v - Li.v), -(Oi.v - Li.v)], Ri = Ki.viewer;
var Si = _e(Ji), Ti = (Si.u1 - Si.u0) * 0.04; Si.u0 -= Ti; Si.u1 += Ti; Si.v0 -= Ti; Si.v1 += Ti;
var Ui = b.folgaAmb, Vi = Ke(Ji.b, Ji.trs), Wi = { x: (Vi.x0 + Vi.x1) / 2, y: (Ji.yB + Ji.yT) / 2, z: (Vi.z0 + Vi.z1) / 2 }, Xi = Ki(Wi);
var Yi = []; D(Ji.trs).forEach(function (dj) { var ej = /^agua/.test(dj.sistema) ? "agua" : "esgoto"; if (Yi.indexOf(ej) < 0) Yi.push(ej); });
var Zi = D(Ji.esconder);
var _i = Ji.ajuste && Ji.ajuste.oculto ? Ji.ajuste.oculto : null;
var $i = null; try { $i = Ve({ cores: b.cor, linhas: Ji.linhas, foco: Yi.length ? Yi : ["agua", "esgoto"], soSistema: !!Ji.grupo, soInstalacao: true, sistemas: af(Ji.trs), semArquitetura: true, soLoucas: Ji.idsLouca, loucasTransl: true, reservTransl: true, pisoOp: b.pisoOp, pecaOp: b.pecaOp, R: Pi, U: Qi, V: Ri, T: [Wi.x, Wi.y, Wi.z], uT: Xi.u, vT: Xi.v, u0: Si.u0, u1: Si.u1, v0: Si.v0, v1: Si.v1,
volumes: D(Ji.volumes).length ? Ji.volumes : undefined, coresConexao: $e(b.cor, b.tomConexao),
ocultar: Zi.length || (_i && (_i.cats.length || _i.discs.length || _i.uids.length)) ? { cats: _i ? _i.cats : [], discs: _i ? _i.discs : [], uids: (_i ? _i.uids : []).concat(Zi) } : undefined,
min: [Vi.x0 - Ui, Ji.yB - 0.05, Vi.z0 - Ui], max: [Vi.x1 + Ui, Ji.yT + b.perspTopo, Vi.z1 + Ui] }); } catch (dj) { $i = null; }
if (!$i || !$i.ok || !$i.url) return null;
var aj = String($i.url).replace(/^data:image\/jpeg;base64,/, ""), bj = typeof atob === "function" ? atob(aj) : (typeof Buffer !== "undefined" ? Buffer.from(aj, "base64").toString("binary") : null);
if (!bj) return null;
We = We || {}; var cj = "f" + (Object.keys(We).length + 1);
We[cj] = { jpeg: bj, pxW: $i.w, pxH: $i.h };
return { key: cj, href: $i.url, volumes: $i.volumes > 0, jpeg: bj, pxW: $i.w, pxH: $i.h, u0: Si.u0, u1: Si.u1, v0: Si.v0, v1: Si.v1 };
}
function ff(Ji, Ki, Li, Mi) {
var Ni = {}; for (var Oi in Ji) if (Object.prototype.hasOwnProperty.call(Ji, Oi)) Ni[Oi] = Ji[Oi];
var Pi = {}; for (var Qi in Ji.rede) if (Object.prototype.hasOwnProperty.call(Ji.rede, Qi)) Pi[Qi] = Ji.rede[Qi];
var Ri = {}; Mi.forEach(function (Vi) { Ri[Vi] = 1; });
Pi.trechos = D(Ji.rede.trechos).filter(function (Vi) { return Ri[Vi.sistema]; });
Pi.conexoes = D(Ji.rede.conexoes).filter(function (Vi) { return Ri[Vi.sistema]; });
Pi.pecas = D(Ji.rede.pecas).filter(function (Vi) { return Ri[Vi.sistema]; });
var Si = {}; Pi.trechos.forEach(function (Vi) { Si[Vi.id] = 1; });
Pi.ligacoes = D(Ji.rede.ligacoes).filter(function (Vi) { return Si[Vi.trecho]; });
Pi.acessorios = D(Ji.rede.acessorios).filter(function (Vi) { return !Vi.sistema || Ri[Vi.sistema]; });
Ni.rede = Pi; Ni.redeTotal = Ji.redeTotal || Ji.rede;
var Ti = [b.esquema.alturaMin]; Pi.ligacoes.forEach(function (Vi) { if (Vi.tipo === "aparelho" && Vi.y != null) Ti.push(Vi.y - Li.cota); });
Pi.acessorios.forEach(function (Vi) { if (Vi.centro) Ti.push(Vi.centro.y - Li.cota); });
Ni.cortaY = Math.max.apply(null, Ti) + b.esquema.folgaTopo;
if (v()) Ni.chaveVista = v().chaveVista(Ki, Mi.join("+"), Li, "esq");
var Ui = Te(Ni, Ki, Li); if (!Ui) return null;
Ui.esquema = true; Ui.sisL = Mi; Ui.amb = Ki;
return Ui;
}
var gf = "saida|tomada|barrilete|coletor|coluna|ventilacao|extravasor|limpeza|alimentacao|respiro";
function hf(Ji) { return String(Ji).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }
function jf(Ji, Ki) { var Li = new RegExp("^bar-" + hf(Ki) + "-(" + gf + ")-\\d+b?$").exec(Ji); return Li ? Li[1] : null; }
var kf = { alimentacao: "HID-AF-ABAST-TUBO", extravasor: "HID-AF-EXTR-TUBO", limpeza: "HID-AF-EXTR-TUBO", ventilacao: "HID-VE-TUBO", respiro: "HID-VE-TUBO" };
function lf(Ji) { return { alimentacao: "ALIMENTAÇÃO", saida: "BARRILETE", tomada: "BARRILETE", barrilete: "BARRILETE", coletor: "BARRILETE", extravasor: "EXTRAVASOR", limpeza: "LIMPEZA" }[Ji] || null; }
function mf(Ji, Ki) {
var Li = "bar-" + Ki.id + "-", Mi = (Ji.ix && Ji.ix.agua_fria) || {}, Ni = { tubos: [], regs: [], colunas: [] };
var Oi = Dc(Ji.modelo).filter(function (Si) { return Si.id !== Ki.id; });
D(Ji.rede && Ji.rede.trechos).forEach(function (Si) {
var Ti = E(Si.id); if (!Si.p1 || !Si.p2) return;
var Ui = jf(Ti, Ki.id), Vi = false;
if (!Ui) { Oi.forEach(function (Yi) { if (!Ui && jf(Ti, Yi.id) === "coletor") { Ui = "coletor"; Vi = true; } }); }
if (!Ui) return;
var Wi = Mi[Ti], Xi = F(Wi && Wi.dn, null) || F(Si.dn, null);
Ni.tubos.push({ id: Ti, parte: Ui, p1: Si.p1, p2: Si.p2, dn: Xi, interlig: Vi });
});
D(Ji.rede && Ji.rede.acessorios).forEach(function (Si) {
var Ti = E(Si.id), Ui = /^bar-.+-rg-(saida|coluna|limpeza|alimentacao)-\d+/.exec(Ti);
if (Ui && Si.centro && new RegExp("^bar-" + hf(Ki.id) + "-rg-").test(Ti)) Ni.regs.push({ id: Ti, parte: Ui[1], centro: Si.centro, dn: F(Si.dn, null) });
});
var Pi = Ni.tubos.filter(function (Si) { return Si.parte === "coluna"; }).map(function (Si) {
var Ti = Ji.colunas && Ji.colunas[Si.id];
return { id: Si.id, x: Si.p1.x, z: Si.p1.z, topo: Math.max(Si.p1.y, Si.p2.y), base: Math.min(Si.p1.y, Si.p2.y), dn: Si.dn, nome: Ti && Ti.nome ? Ti.nome : null };
});
var Qi = {}; Pi = Pi.filter(function (Si) { var Ti = Math.round(Si.x * 100) + "," + Math.round(Si.z * 100); if (Qi[Ti]) { if (Si.dn != null && (Qi[Ti].dn == null || Si.dn > Qi[Ti].dn)) Qi[Ti].dn = Si.dn; return false; } Qi[Ti] = Si; return true; });
Pi.sort(function (Si, Ti) { return Si.x - Ti.x || Si.z - Ti.z; });
var Ri = {}; Pi.forEach(function (Si) { if (Si.nome) Ri[Si.nome] = (Ri[Si.nome] || 0) + 1; });
if (Pi.some(function (Si) { return !Si.nome || Ri[Si.nome] > 1; })) Pi.forEach(function (Si, Ti) { Si.nome = "AF-" + (Ti + 1); });
Ni.colunas = Pi;
return Ni;
}
function nf(Ji, Ki, Li, Mi, Ni, Oi, Pi, Qi) {
var Ri = 0, Si = 1, Ti = Li - Ji, Ui = Mi - Ki, Vi = [-Ti, Ti, -Ui, Ui], Wi = [Ji - Ni, Oi - Ji, Ki - Pi, Qi - Ki];
for (var Xi = 0; Xi < 4; Xi++) {
if (Vi[Xi] === 0) { if (Wi[Xi] < 0) return null; continue; }
var Yi = Wi[Xi] / Vi[Xi]; if (Vi[Xi] < 0) { if (Yi > Si) return null; if (Yi > Ri) Ri = Yi; } else { if (Yi < Ri) return null; if (Yi < Si) Si = Yi; }
}
return [Ji + Ri * Ti, Ki + Ri * Ui, Ji + Si * Ti, Ki + Si * Ui];
}
function pf(Ji, Ki) {
var Li = Ji.modelo && Ji.modelo.estado, Mi = Ji.modelo && Ji.modelo.avaliarFam, Ni = { alim: { tubo: false }, cons: { tubo: false }, extr: { tubo: false }, limp: { tubo: false } }, Oi = null, Pi = [], Qi = null;
D(Li && Li.familias).forEach(function (Xi) { if (E(Xi.id) === Ki.id) Oi = Xi; });
if (Oi && typeof Mi === "function") { try { Qi = Mi(Oi.famId, Oi.tipoId, Oi.inst || {}) || {}; Pi = D(Qi.conectores); } catch (Xi) { Pi = []; Qi = null; } }
function Ri(Xi) { return Pi.filter(function (Yi) { return Xi.test(E(Yi.id)); })[0] || null; }
var Si = { alim: Ri(b.reserv.reAlim), cons: Ri(b.reserv.reCons), extr: Ri(b.reserv.reExtr), limp: Ri(b.reserv.reLimp) };
Object.keys(Si).forEach(function (Xi) { if (Si[Xi]) { Ni[Xi].y = F(Si[Xi].y, null); Ni[Xi].dn = F(Si[Xi].dn, 0) > 0 ? F(Si[Xi].dn, null) : null; } });
var Ti = (Ji.ix && Ji.ix.agua_fria) || {};
function Ui(Xi) { var Yi = Ti[E(Xi.id)]; return F(Yi && Yi.dn, null) || F(Xi.dn, null); }
D(Li && Li.instalacoes && Li.instalacoes.trechos).forEach(function (Xi) {
Object.keys(b.reserv.parte).forEach(function (Yi) {
var Zi = Ui(Xi);
if ((E(Xi.bar) === Ki.id && E(Xi.barParte) === b.reserv.parte[Yi]) || jf(E(Xi.id), Ki.id) === b.reserv.parte[Yi]) { Ni[Yi].tubo = true; if (Zi > 0) Ni[Yi].dn = Zi; }
});
});
var Vi = n(), Wi = [];
if (Vi && Vi.conectoresDe && Qi && Oi) { try { Wi = Vi.conectoresDe(Qi, { id: Oi.id, x: Oi.x, y: Oi.y, z: Oi.z, rotY: Oi.rotY != null ? Oi.rotY : (Oi.inst && Oi.inst.rotY) }); } catch (Xi) { Wi = []; } }
Object.keys(Ni).forEach(function (Xi) {
if (Ni[Xi].tubo) return;
var Yi = b.reserv["re" + ({ alim: "Alim", cons: "Cons", extr: "Extr", limp: "Limp" })[Xi]];
Wi.filter(function (Zi) { return Yi.test(E(Zi.id).split(":").pop()); }).forEach(function (Zi) {
D(Li && Li.instalacoes && Li.instalacoes.trechos).forEach(function (_i) {
if (Ni[Xi].tubo && Ni[Xi].dn != null && !(Ui(_i) > Ni[Xi].dn)) return;
if (!_i.p1 || !_i.p2 || (Math.min(Tf(_i.p1, Zi), Tf(_i.p2, Zi)) > b.reserv.tolConector)) return;
Ni[Xi].tubo = true; Ni[Xi].ponta = Tf(_i.p1, Zi) <= Tf(_i.p2, Zi) ? _i.p1 : _i.p2; var $i = Ui(_i); if ($i > 0) Ni[Xi].dn = $i;
});
});
});
return Ni;
}
function qf(Ji, Ki) {
var Li = Ji.pavs[0]; Ji.pavs.forEach(function (Mi) { if (Mi.cota <= Ki.y + b.reserv.tolPav) Li = Mi; });
return Li;
}
function rf() { var Ji = Xa().E.T, Ki = b.reserv; return Ji.titulo * Ki.fracTit + Ji.escala * Ki.fracEsc + Ki.folgaTit; }
function sf(Ji, Ki, Li) {
var Mi = Li.tubos.filter(function (Pi) { return Pi.parte === "coletor"; }), Ni = Dc(Ji.modelo).filter(function (Pi) { return Pi.id !== Ki.id; });
if (!Mi.length || !Ni.length) return null;
var Oi = Mi.reduce(function (Pi, Qi) { return Qi.dn != null && Qi.dn > Pi ? Qi.dn : Pi; }, 0);
return b.reserv.rotInter + Ni.map(function (Pi) { return Pi.nome; }).join(b.reserv.rotInterJunta) + " - " + (Oi ? "DN " + Oi : "DN a confirmar");
}
function tf() { return d("HidDetReal", "./hiddetreal.js"); }
function uf(Ji, Ki) {
var Li = Xa().E.camadas; function Mi(Ni) { return Li[Ni] ? Li[Ni].cor : b.reserv.corProj; }
return { br: J, larg: function (Ni, Oi) { return Ji.AP.largTexto(Ni, Oi); }, quebrar: Ji.AP.quebrar, corSis: function (Ni) { return Mi("HID-" + (O[Ni] || "AF") + "-TUBO"); }, corCam: Mi,
barrilete: mf, dadosArq: sb, ligacoes: pf, interlig: sf, alcance: Ki, rotuloPeca: function (Ni) { return Gb(Ji.rede, Ni.id); } };
}
function vf(Ji, Ki) {
if (![Ki.x, Ki.y, Ki.z].every(function (Li) { return isFinite(Li); }) || !tf()) return false;
try { return !!tf().cenaReservatorio(Ji, Ki, uf(Ji)); } catch (Li) { return false; }
}
function wf(Ji, Ki, Li, Mi) {
var Ni = tf(), Oi = uf(Ji, Mi), Pi = Ni ? Ni.cenaReservatorio(Ji, Ki, Oi) : null; if (!Pi) return null;
var Qi = Xa().E.T, Ri = b.folgaVista, Si = rf(), Ti = { h: Qi.cota, k: 1000 / Li, avisos: Ji.avisos };
var Ui = Ni.corteCaixaDagua(Ji, Pi, "x", "A", Oi, Ti), Vi = Ni.corteCaixaDagua(Ji, Pi, "z", "B", Oi, { h: Ti.h, k: Ti.k, avisos: Ti.avisos, yB: Ui.yB }), Wi = Ni.plantaCaixaDagua(Ji, Pi, [Ui, Vi], Oi, Ti);
function Xi(_i, $i, aj, bj) {
return { tipo: _i, titulo: $i, escala: Li, w: Math.max(aj.w, T($i, b.tituloVista.hNome * b.reserv.fracTit) + 2 * b.tituloVista.r + Ri), h: aj.h + Ri + Si, desenhar: function (cj, dj, ej) {
cj._cotaAttr = ' data-cota="reservatorio"'; aj.desenhar(cj, dj, ej); cj._cotaAttr = null;
var fj = cj._tituloK, gj = cj._tituloMaxW; cj._tituloK = b.reserv.fracTit; cj._tituloMaxW = this.w; W(cj, dj, ej + aj.h + Ri, $i, "ESC 1:" + Li + bj); cj._tituloK = fj; cj._tituloMaxW = gj;
} };
}
var Yi = [Xi("reservatorio-corte", "CORTE A-A - " + Ki.nome, Ui, " - cotas e níveis em m"), Xi("reservatorio-planta", "PLANTA - " + Ki.nome, Wi, " - cotas em m"), Xi("reservatorio-corte", "CORTE B-B - " + Ki.nome, Vi, "")];
var Zi = function (_i) { return wf(Ji, Ki, _i, Mi); };
Yi.forEach(function (_i, $i) { _i.ref = { g: "reserv:" + E(Ki.id || Ki.nome), e: Li, i: $i, monta: Zi }; });
Yi.semParede = Wi.semParede; Yi.semApoio = Ui.semApoio && Vi.semApoio; Yi.fundo = Pi.b.y0; return Yi;
}
function xf(Ji, Ki, Li) {
var Mi = { alim: "a alimentação", cons: "o consumo", extr: "o extravasor", limp: "a limpeza" }, Ni = pf(Ji, Ki), Oi = Object.keys(Mi), Pi = Oi.filter(function (Si) { return Ni[Si].dn == null && !Ni[Si].tubo; }), Qi = Oi.filter(function (Si) { return Ni[Si].dn == null && Ni[Si].tubo; });
function Ri(Si) { return Si.map(function (Ti) { return Mi[Ti]; }).join(", "); }
if (Li.semApoio) Ji.avisos.push("Reservatório " + Ki.nome + ": não há laje, base nem parede embaixo da caixa no modelo (fundo a " + J(Li.fundo, 2) + " m). Modelar o apoio: ele entra sozinho no corte.");
if (Li.semParede) Ji.avisos.push("Reservatório " + Ki.nome + ": nenhuma parede perto da caixa - só a cota do diâmetro (sem cota até a face da parede).");
if (Pi.length) Ji.avisos.push("Reservatório " + Ki.nome + ": sem ligação no modelo para " + Ri(Pi) + ": a confirmar - lançar o tubo ou rodar o barrilete.");
if (Qi.length) Ji.avisos.push("Reservatório " + Ki.nome + ": DN não informado para " + Ri(Qi) + ": conferir no modelo.");
return Pi.indexOf("alim") >= 0 ? Ki.nome + ": SEM ALIMENTAÇÃO (BOIA) NO MODELO - LIGAR O ALIMENTADOR À ENTRADA DA CAIXA" : "";
}
function yf(Ji) { return Ji.map(function (Ki) { var Li = {}; for (var Mi in Ki) if (Object.prototype.hasOwnProperty.call(Ki, Mi)) Li[Mi] = Ki[Mi]; return Li; }); }
function zf(Ji, Ki, Li) {
var Mi = b.reserv, Ni = Ji.geo.area, Oi = [], Pi = null;
Ki.forEach(function (Qi) {
var Ri = null, Si = null, Ti = null, Ui, Vi;
for (Ui = 0; Ui < Mi.escalas.length && !Ri; Ui++) for (Vi = 0; Vi < Mi.alcances.length && !Ri; Vi++) {
Si = wf(Ji, Qi.q, Mi.escalas[Ui], Mi.alcances[Vi]); if (!Si) return;
if (Si.some(function (_i) { return _i.w > Ni.w || _i.h > Ni.h; })) continue;
Ti = ab(Si, Ni); if (Ti.length === 1) { Ri = Ti[0]; if (Ui) Ji.avisos.push("Reservatório " + Qi.q.nome + ": a planta e os cortes saíram na 1:" + Mi.escalas[Ui] + " (não cabem na 1:" + Mi.escalas[0] + " neste formato de folha)."); }
}
if (!Si) return;
if (!Ri) { Ri = ab(Si, Ni)[0]; Ji.avisos.push("Reservatório " + Qi.q.nome + ": a planta e os cortes não cabem na 1:" + Mi.escalas[Mi.escalas.length - 1] + " desta folha - usar folha maior."); }
Si[0].naoLiberado = xf(Ji, Qi.q, Si);
if (Li && Qi.ligada && Pi) for (Vi = 0; Vi < Mi.alcances.length; Vi++) {
var Wi = Pi.qs.concat([Qi.q]), Xi = []; Wi.forEach(function (_i) { Xi = Xi.concat(wf(Ji, _i, Mi.escalas[0], Mi.alcances[Vi])); });
if (Xi.some(function (_i) { return _i.w > Ni.w || _i.h > Ni.h; })) continue; var Yi = ab(yf(Xi), Ni); if (Yi.length !== 1) continue;
Pi.itens = Yi[0].itens; Pi.ocupacao = Yi[0].ocupacao; Pi.nomes.push(Qi.q.nome); Pi.is.push(Qi.i); Pi.qs = Wi; return;
}
var Zi = { itens: Ri.itens, ocupacao: Ri.ocupacao, nomes: [Qi.q.nome], is: [Qi.i], qs: [Qi.q] }; Oi.push(Zi); if (Qi.ligada) Pi = Zi;
});
return Oi;
}
function Af(Ji, Ki, Li) {
var Mi = b.reserv, Ni = Ji.geo.area, Oi, Pi;
for (Oi = 0; Oi < Mi.escalas.length; Oi++) for (Pi = 0; Pi < Mi.alcances.length; Pi++) {
if (Mi.escalas[Oi] > Mi.escJunta) return null;
var Qi = wf(Ji, Ki, Mi.escalas[Oi], Mi.alcances[Pi]); if (!Qi) return null;
if (Qi.some(function (Si) { return Si.w > Ni.w || Si.h > Ni.h; })) continue;
var Ri = ab(yf(Li.itens).concat(Qi), Ni); if (Ri.length !== 1) continue;
Qi[0].naoLiberado = xf(Ji, Ki, Qi);
return Ri[0];
}
return null;
}
function Bf(Ji, Ki, Li, Mi, Ni) {
var Oi = tf(), Pi = b.corteSan, Qi = Math.max(0, Pi.escalas.indexOf(Li)), Ri = Xa().E.T, Si = b.folgaVista, Ti = rf(), Ui = null;
try { Ui = Oi.corteSanitario(Ji, Ki, Ni || uf(Ji), { h: Ri.cota, k: 1000 / Li, avisos: Ji.avisos, wDir: Pi.wDir[Qi], hInf: Pi.hInf[Qi] }); } catch (Zi) { Mi.push("Corte esquemático, " + E(Ki.nome) + ": " + (Zi && Zi.message || Zi)); } if (!Ui) return null;
var Vi = "CORTE ESQUEMÁTICO - " + E(Ki.nome).toUpperCase(), Wi = Math.max(Ui.w, T(Vi, b.tituloVista.hNome * b.reserv.fracTit) + 2 * b.tituloVista.r + Si), Xi = Ui.h + Si + Ti;
var Yi = function (Zi) { var _i = Bf(Ji, Ki, Zi, [], Ni); return _i ? [_i] : null; };
return { tipo: "corte-sanitario", titulo: Vi, escala: Li, ref: { g: "corte-san", e: Li, i: 0, monta: Yi }, w: Wi, h: Xi, corte: Ui, nome: E(Ki.nome), desenhar: function (Zi, _i, $i) {
Zi._cotaAttr = ' data-cota="corte-sanitario"'; Ui.desenhar(Zi, _i, $i); Zi._cotaAttr = null; var aj = Zi._tituloK, bj = Zi._tituloMaxW; Zi._tituloK = b.reserv.fracTit; Zi._tituloMaxW = Wi;
W(Zi, _i, $i + Ui.h + Si, Vi, "ESC 1:" + Li + " - níveis em m a partir do piso acabado"); Zi._tituloK = aj; Zi._tituloMaxW = bj;
} };
}
function Cf(Ji) {
var Ki = tf(), Li = b.corteSan, Mi = Ji.geo.area, Ni = uf(Ji), Oi = null, Pi; if (!Ki || !Ki.corteSanitario) return null;
for (Pi = 0; Pi < Li.escalas.length && !Oi; Pi++) {
var Qi = Li.escalas[Pi], Ri = [], Si = [], Ti = false; D(Ji.ambientes).forEach(function (Zi) {
var _i = Bf(Ji, Zi, Qi, Si, Ni); if (!_i) return;
if (_i.w > Mi.w || _i.h > Mi.h) { Ti = true; Si.push("Corte esquemático, " + E(Zi.nome) + ": não cabe na 1:" + Qi + " desta folha."); return; }
if (_i.corte.semLaje) Si.push("Corte esquemático, " + E(Zi.nome) + ": o modelo não tem laje nem telhado sobre o cômodo; o corte sai sem eles. Modelar a cobertura: ela entra sozinha.");
Ri.push(_i);
});
var Ui = Pi === Li.escalas.length - 1, Vi = Ri.length ? ab(Ri, Mi) : []; if (!Ui && (Ti || Vi.length > Math.max(1, Math.ceil(Ri.length / Li.porFolha)))) continue;
Si.forEach(function (Zi) { Ji.avisos.push(Zi); }); Oi = Vi;
}
if (!Oi || !Oi.length) return null;
var Wi = {}, Xi = {}; Oi.forEach(function (Zi) { Zi.nomes = Zi.itens.map(function (_i) { Object.keys(_i.corte.trechos).forEach(function ($i) { Wi[$i] = 1; }); if (_i.corte.reservatorio) Xi[_i.corte.reservatorio] = 1; return _i.nome; }); });
var Yi = $f(Ji.rede, Ji.ix, Ji.colunas).todas.every(function (Zi) { return Zi.trechos.some(function (_i) { return Wi[_i.id]; }); }) && Dc(Ji.modelo).every(function (Zi) { return Xi[Zi.id]; });
return { folhas: Oi, cobre: Yi };
}
function Df(Ji) {
$(Ji.D, Ji.persp && Ji.persp.trs);
var Ki = Ji.D, Li = Ji.areaPersp || Ji.geo.area, Mi = g().K, Ni = Ji.persp, Oi = b.hRotPlanta, Pi = Ni.P, Qi = Ni.pv, Ri = Ni.b, Si = b.esquema, Ti = Ji.semLegenda ? 0 : b.titulo;
if (!Ji.semLegenda) W(Ki, Li.x + 4, Li.y + 2, Ji.titulo, "SEM ESCALA - isométrico 30°, vista " + (Ni.vistaNome || Ni.vista) + "; alturas em m do piso acabado");
var Ui = Ji.modelo.estado, Vi = [], Wi = [];
db(Ui, Qi).forEach(function (Mj) {
var Nj = Ce(Mj, { x0: Ri.x0 - Mj.esp, x1: Ri.x1 + Mj.esp, z0: Ri.z0 - Mj.esp, z1: Ri.z1 + Mj.esp }); if (!Nj) return;
var Oj = Mj.esp / 2; Vi.push([[Nj.a[0] - Mj.n[0] * Oj, Nj.a[1] - Mj.n[1] * Oj], [Nj.b[0] - Mj.n[0] * Oj, Nj.b[1] - Mj.n[1] * Oj], [Nj.b[0] + Mj.n[0] * Oj, Nj.b[1] + Mj.n[1] * Oj], [Nj.a[0] + Mj.n[0] * Oj, Nj.a[1] + Mj.n[1] * Oj]]);
});
var Xi = null; try { Xi = eb(Fa(Ji, Ni.trs, Qi, null), [Ri.x0, Ri.x1], [Ri.z0, Ri.z1]); } catch (Mj) { Xi = null; }
D(Xi && Xi.loucas).forEach(function (Mj) { var Nj = [(Mj[0][0] + Mj[1][0]) / 2, (Mj[0][2] + Mj[1][2]) / 2]; if (Nj[0] >= Ri.x0 - 0.05 && Nj[0] <= Ri.x1 + 0.05 && Nj[1] >= Ri.z0 - 0.05 && Nj[1] <= Ri.z1 + 0.05) Wi.push(Mj); });
var Yi = Qi.cota;
function Zi(Mj, Nj, Oj) { return Pi({ x: Mj, y: Nj, z: Oj }); }
var _i = [], $i = [];
function aj(Mj) { _i.push(Mj.u); $i.push(Mj.v); }
Vi.forEach(function (Mj) { Mj.forEach(function (Nj) { aj(Zi(Nj[0], Yi, Nj[1])); }); });
[[Ri.x0, Ri.z0], [Ri.x1, Ri.z0], [Ri.x1, Ri.z1], [Ri.x0, Ri.z1]].forEach(function (Mj) { aj(Zi(Mj[0], Yi, Mj[1])); });
Ni.trs.forEach(function (Mj) { aj(Pi({ x: Mj.p1.x, y: Math.min(Mj.p1.y, Ni.yT), z: Mj.p1.z })); aj(Pi({ x: Mj.p2.x, y: Math.min(Mj.p2.y, Ni.yT), z: Mj.p2.z })); });
var bj = { x0: Ri.x0 - 0.3, x1: Ri.x1 + 0.3, z0: Ri.z0 - 0.3, z1: Ri.z1 + 0.3 }, cj = Oi * 3.5;
[[bj.x0, bj.z0], [bj.x1, bj.z0], [bj.x1, bj.z1], [bj.x0, bj.z1]].forEach(function (Mj) { aj(Zi(Mj[0], Yi, Mj[1])); });
var dj = Math.min.apply(null, _i), ej = Math.max.apply(null, _i), fj = Math.min.apply(null, $i), gj = Math.max.apply(null, $i), hj = Si.margem;
var ij = Math.min((Li.w - 2 * hj - Si.folgaChamada) / Math.max(ej - dj, 1e-6), (Li.h - Ti - 2 * hj - cj) / Math.max(gj - fj, 1e-6), b.perspKMax);
var jj = Li.x + hj + (Li.w - 2 * hj - Si.folgaChamada - (ej - dj) * ij) / 2 - dj * ij, kj = Li.y + Ti + hj + (Li.h - Ti - 2 * hj - cj - (gj - fj) * ij) / 2 - fj * ij;
function lj(Mj) { return [Mj.u * ij + jj, Mj.v * ij + kj]; }
function mj(Mj) { return Mj.map(function (Nj) { var Oj = lj(Zi(Nj[0], Yi, Nj[1])); return G(Oj[0]) + "," + G(Oj[1]); }).join(" "); }
Ki.add('<polygon points="' + mj([[Ri.x0, Ri.z0], [Ri.x1, Ri.z0], [Ri.x1, Ri.z1], [Ri.x0, Ri.z1]]) + '" fill="#ffffff" stroke="#9aa0a6" stroke-width="0.13" data-cam="HID-CONTEXTO"/>');
var nj = null; try { nj = tb(Ji, Qi); } catch (Mj) { nj = null; }
function oj(Mj) { return Mj.x >= bj.x0 && Mj.x <= bj.x1 && Mj.z >= bj.z0 && Mj.z <= bj.z1; }
if (nj && nj.paredes.length) {
var pj = function (Mj, Nj) { return lj(Zi(Mj, Yi, Nj)); };
var qj = { k: ij * Math.sqrt(Math.abs((Zi(1, 0, 0).u - Zi(0, 0, 0).u) * (Zi(0, 0, 1).v - Zi(0, 0, 0).v) - (Zi(0, 0, 1).u - Zi(0, 0, 0).u) * (Zi(1, 0, 0).v - Zi(0, 0, 0).v))), ox: 0, oy: 0, caixa: [0, 0, 1, 1],
P: pj, Pp: function (Mj) { return pj(Mj[0], Mj[1]); }, L: function (Mj) { return Mj * qj.k; }, larg: 0, alt: 0 };
var rj = { paredes: [], pilares: [], vaos: [], moveis: [], ambientes: [] };
nj.paredes.forEach(function (Mj) { var Nj = cf(Mj.pts, bj); if (Nj.length >= 3) { var Oj = {}; for (var Pj in Mj) Oj[Pj] = Mj[Pj]; Oj.pts = Nj; rj.paredes.push(Oj); } });
nj.pilares.forEach(function (Mj) { var Nj = cf(Mj.pts, bj); if (Nj.length >= 3) { var Oj = {}; for (var Pj in Mj) Oj[Pj] = Mj[Pj]; Oj.pts = Nj; rj.pilares.push(Oj); } });
nj.vaos.forEach(function (Mj) { if (oj(Mj)) rj.vaos.push(Mj); });
Da(Ki, [[bj.x0, bj.z0], [bj.x1, bj.z0], [bj.x1, bj.z1], [bj.x0, bj.z1]].map(function (Mj) { return pj(Mj[0], Mj[1]); }));
Ki.add('<g data-cam="HID-CONTEXTO">' + xb(Ji, rj, 1, 0, 0, [], qj).svg + "</g>");
Ki.add("</g>");
rj.paredes.forEach(function (Mj) { df(Ki, Mj.pts.map(function (Nj) { return pj(Nj[0], Nj[1]); }), Si.hachPasso); });
} else Vi.forEach(function (Mj) { Ki.add('<polygon points="' + mj(Mj) + '" fill="#e6e6e6" stroke="#7f7f7f" stroke-width="0.18" data-cam="HID-CONTEXTO"/>'); });
Wi.forEach(function (Mj) { var Nj = lj(Zi(Mj[0][0], Yi, Mj[0][2])), Oj = lj(Zi(Mj[1][0], Yi, Mj[1][2])); Ki.linha(Nj[0], Nj[1], Oj[0], Oj[1], "HID-LOUCA"); });
var sj = lj(Zi((Ri.x0 + Ri.x1) / 2, Yi, (Ri.z0 + Ri.z1) / 2)), tj = lj(Zi(Ri.x0 + 1, Yi, Ri.z0)), uj = lj(Zi(Ri.x0, Yi, Ri.z0));
var vj = Math.atan2(tj[1] - uj[1], tj[0] - uj[0]) * 180 / Math.PI; if (vj > 90) vj -= 180; if (vj < -90) vj += 180;
void vj; var wj = [[Ri.x0, Ri.z0], [Ri.x1, Ri.z0], [Ri.x1, Ri.z1], [Ri.x0, Ri.z1]].map(function (Mj) { return lj(Zi(Mj[0], Yi, Mj[1])); }).reduce(function (Mj, Nj) { return Nj[1] > Mj[1] ? Nj : Mj; }), xj = (gj - fj) * ij + (fj * ij + kj);
Ki.texto(Math.min(Math.max(sj[0], Li.x + hj + 20), Li.x + Li.w - hj - 20), Math.max(wj[1], xj) + cj * 0.75, E(Ni.amb && Ni.amb.nome).toUpperCase(), Oi * 1.4, { al: "C", cor: "#6e6e6e" });
var yj = [], zj = [], Aj = [], Bj = [], Cj = [];
function Dj(Mj) { var Nj = Ki.E.camadas["HID-" + (O[Mj] || "AF") + "-TUBO"]; return Nj ? Nj.cor : "#000"; }
Ni.trs.forEach(function (Mj) {
var Nj = { x: Mj.p1.x, y: Math.min(Mj.p1.y, Ni.yT), z: Mj.p1.z }, Oj = { x: Mj.p2.x, y: Math.min(Mj.p2.y, Ni.yT), z: Mj.p2.z };
var Pj = lj(Pi(Nj)), Qj = lj(Pi(Oj)), Rj = Math.hypot(Qj[0] - Pj[0], Qj[1] - Pj[1]); if (Rj < 0.2) return;
var Sj = Dj(Mj.sistema), Tj = Mj.sistema === "ventilacao";
Ki.add('<line x1="' + G(Pj[0]) + '" y1="' + G(Pj[1]) + '" x2="' + G(Qj[0]) + '" y2="' + G(Qj[1]) + '" stroke="' + Sj + '" stroke-width="' + G(Si.pena) + '"' + (Tj ? ' stroke-dasharray="2 1"' : "") + ' stroke-linecap="round" data-cam="HID-' + (O[Mj.sistema] || "AF") + '-TUBO"/>');
if (Ji.chk) Ji.chk.tubos.push([Pj[0], Pj[1], Qj[0], Qj[1]]);
Cj.push([Pj[0], Pj[1], Qj[0], Qj[1]]);
if (Rj >= Si.minRotulo) yj.push({ s: "ø" + Mj.dn, h: Oi, tipo: "dn", camada: "HID-TEXTO", trecho: Mj.id, anchors: [[(Pj[0] + Qj[0]) / 2, (Pj[1] + Qj[1]) / 2]], prio: 2, d0: Si.d0 });
if (Nj.y < Mj.p1.y - 1e-6 || Oj.y < Mj.p2.y - 1e-6) { var Uj = Pj[1] < Qj[1] ? Pj : Qj, Vj = g().K.quebraTam; Ki.linha(Uj[0] - Vj, Uj[1] + Vj * 0.4, Uj[0] + Vj, Uj[1] - Vj * 0.4, "HID-SIMBOLO"); }
});
var Ej = []; Ni.trs.forEach(function (Mj) { var Nj = lj(Pi({ x: Mj.p1.x, y: Math.min(Mj.p1.y, Ni.yT), z: Mj.p1.z })), Oj = lj(Pi({ x: Mj.p2.x, y: Math.min(Mj.p2.y, Ni.yT), z: Mj.p2.z })); Ej.push([Nj[0], Nj[1], Oj[0], Oj[1]]); });
Ni.itens.forEach(function (Mj) { if (Mj.tipo !== "conexao") return; var Nj = lj(Mj.p), Oj = da(Ej, Nj[0], Nj[1], b.simbCx.tolNo); ba(Ki, Mj.cx.tipo, Nj[0], Nj[1], Oj, Dj(Mj.cx.sistema)); });
var Fj = lj(Zi(0, 0, 0)), Gj = lj(Zi(1, 0, 0)), Hj = Math.hypot(Gj[0] - Fj[0], Gj[1] - Fj[1]), Ij = [(Gj[0] - Fj[0]) / Hj, (Gj[1] - Fj[1]) / Hj];
if (Ij[0] < 0) Ij = [-Ij[0], -Ij[1]];
var Jj = Math.atan2(Ij[1], Ij[0]) * 180 / Math.PI;
function Kj(Mj, Nj, Oj, Pj) {
var Qj = Si.chamada, Rj = [Mj[0] + Ij[0] * Qj, Mj[1] + Ij[1] * Qj];
Ki.add('<line x1="' + G(Mj[0]) + '" y1="' + G(Mj[1]) + '" x2="' + G(Rj[0]) + '" y2="' + G(Rj[1]) + '" stroke="' + Pj + '" stroke-width="' + G(Si.penaChamada) + '" stroke-dasharray="1.8 0.7" data-cam="HID-CHAMADA"/>');
Ki.linha(Rj[0] - 1.2, Rj[1] + 1.2, Rj[0] + 1.2, Rj[1] - 1.2, "HID-SIMBOLO");
var Sj = (Oj >= 0 ? "+" : "") + J(Oj, 2), Tj = Rj[0] - Ij[0] * 1.5 + Ij[1] * Oi * 0.7, Uj = Rj[1] - Ij[1] * 1.5 - Ij[0] * Oi * 0.7;
Ki.texto(Tj, Uj, Sj, Oi * 1.05, { al: "D", rot: Jj, cor: Pj, semCaixa: true });
var Vj = L(Sj, Oi * 1.05); zj.push({ tipo: "obst", x: 0, y: 0, r: 0, camada: "HID-SIMBOLO", box: [Math.min(Mj[0], Tj - Vj) - 0.5, Math.min(Mj[1], Rj[1]) - Oi * 1.6, Math.max(Rj[0], Tj) + 0.5, Math.max(Mj[1], Rj[1]) + 0.5] });
if (Nj) yj.push({ s: Nj, h: Oi, tipo: "aparelho", camada: "HID-TEXTO", trecho: "pt-" + Nj, anchors: [Mj], prio: 0, d0: Si.d0 });
Ki.ponto(Mj[0], Mj[1], Si.no * 0.9, Pj);
}
var Lj = {};
Ni.pontos.forEach(function (Mj) {
if (Lj[Mj.alvo]) return; Lj[Mj.alvo] = 1;
var Nj = null; Ni.trs.forEach(function (Oj) { if (Oj.id === Mj.trecho) Nj = Oj; });
Kj(lj(Pi(Mj)), Ji.nomeAp(Mj.famInst), Mj.y - Qi.cota, Dj(Nj ? Nj.sistema : Ni.sisL[0]));
});
Ni.acess.forEach(function (Mj) {
var Nj = lj(Pi(Mj.centro)), Oj = ({ registro_gaveta: "RG", registro_esfera: "RE", registro_pressao: "RP", valvula_retencao: "VR" })[Mj.acessorio] || "RG", Pj = Mi.regC / 2;
var Qj = da(Cj, Nj[0], Nj[1], Pj * 1.5); ca(Ki, Mj.acessorio, Nj[0], Nj[1], Pj, Qj[0] || [1, 0]);
zj.push({ tipo: "obst", x: 0, y: 0, r: 0, camada: "HID-SIMBOLO", box: [Nj[0] - Pj, Nj[1] - Pj, Nj[0] + Pj, Nj[1] + Pj] });
yj.push({ s: Oj + " " + (Mj.centro.y - Qi.cota >= 0 ? "+" : "") + J(Mj.centro.y - Qi.cota, 2), h: Oi, tipo: "registro", camada: "HID-TEXTO", trecho: Mj.id, anchors: [Nj], prio: 0, d0: Si.d0 });
});
Ni.itens.forEach(function (Mj) {
if (Mj.tipo !== "peca") return; var Nj = Mj.pts.map(lj); Ki.poli(Nj, "HID-SIMBOLO", true);
var Oj = Nj.map(function (Sj) { return Sj[0]; }), Pj = Nj.map(function (Sj) { return Sj[1]; });
zj.push({ tipo: "obst", x: 0, y: 0, r: 0, camada: "HID-SIMBOLO", box: [Math.min.apply(null, Oj), Math.min.apply(null, Pj), Math.max.apply(null, Oj), Math.max.apply(null, Pj)] });
var Qj = Nj.reduce(function (Sj, Tj) { return [Sj[0] + Tj[0] / Nj.length, Sj[1] + Tj[1] / Nj.length]; }, [0, 0]), Rj = Gb(Ji.rede, Mj.k.id);
if (Rj) yj.push({ s: Rj, h: Oi, tipo: "peca", camada: "HID-TEXTO", trecho: Mj.k.id, anchors: [Qj], prio: 1, d0: Si.d0 * 1.5 });
});
g().afastar(yj, zj, Aj, Bj, Cj, Ji.avisos);
aa(Ki, { linhas: Aj, simbolos: zj, textos: Bj }, 0, 0, Ji.chk);
Ji.prims.push({ linhas: [], simbolos: [], textos: [], trechos: [] });
return { escala: "SEM ESCALA" };
}
function Ef(Ji, Ki, Li, Mi) {
var Ni = b.isoRef, Oi = Li.P, Pi = Li.pv, Qi = Li.b, Ri = Pi.cota;
var Si = null; if (!D(Li.faces).length) { try { Si = tb(Ji, Pi); } catch (bj) { Si = null; } }
if (Si) {
var Ti = { x0: Qi.x0 - Ni.alemAmb, x1: Qi.x1 + Ni.alemAmb, z0: Qi.z0 - Ni.alemAmb, z1: Qi.z1 + Ni.alemAmb };
Si.paredes.concat(Si.pilares).forEach(function (bj) {
var cj = cf(bj.pts, Ti); if (cj.length < 3) return;
if (Li.dCentro != null) { var dj = 0, ej = 0; cj.forEach(function (fj) { dj += fj[0]; ej += fj[1]; }); if (Oi({ x: dj / cj.length, y: 0, z: ej / cj.length }).d > Li.dCentro + b.perspFrente) return; }
Ki.add('<polygon points="' + cj.map(function (fj) { var gj = Mi(Oi({ x: fj[0], y: Ri, z: fj[1] })); return G(gj[0]) + "," + G(gj[1]); }).join(" ") + '" fill="none" stroke="' + Ni.corParede + '" stroke-width="' + G(Ni.penaParede) + '" stroke-linejoin="round" data-cam="HID-CONTEXTO"/>');
});
}
var Ui = !!(Ji.raster && Ji.raster.volumes);
if (!Ui) D(Li.faces).forEach(function (bj) { if (bj.topo) return; Ki.add('<polygon points="' + bj.pts.map(function (cj) { var dj = Mi(cj); return G(dj[0]) + "," + G(dj[1]); }).join(" ") + '" fill="none" stroke="' + Ni.corL + '" stroke-width="' + G(Ni.penaL) + '" stroke-linejoin="round" data-cam="HID-CONTEXTO"/>'); });
if (!Ui) D(Li.loucas).forEach(function (bj) { var cj = Mi(Oi({ x: bj[0][0], y: bj[0][1], z: bj[0][2] })), dj = Mi(Oi({ x: bj[1][0], y: bj[1][1], z: bj[1][2] })); Ki.linha(cj[0], cj[1], dj[0], dj[1], "HID-LOUCA"); });
if (!Ui && D(Li.piso).length) Ki.add('<polygon points="' + Li.piso.map(function (bj) { var cj = Mi(bj); return G(cj[0]) + "," + G(cj[1]); }).join(" ") + '" fill="none" stroke="' + Ni.corParede + '" stroke-width="' + G(Ni.penaParede) + '" data-cam="HID-CONTEXTO"/>');
var Vi = [];
(function () {
var bj = D(Li.trs).filter(function (kj) { return /^agua/.test(kj.sistema); }); if (!bj.length) return;
function cj(kj) { return Math.round(kj.x * 200) + "|" + Math.round(kj.y * 200) + "|" + Math.round(kj.z * 200); }
var dj = {}; bj.forEach(function (kj) { [[kj.p1, kj.p2], [kj.p2, kj.p1]].forEach(function (lj) { var mj = cj(lj[0]); (dj[mj] = dj[mj] || []).push({ t: kj, de: lj[0], para: lj[1] }); }); });
var ej = {}; D(Li.pontos).forEach(function (kj) { ej[cj(kj)] = 1; });
var fj = Object.keys(dj).filter(function (kj) { return dj[kj].length === 1 && !ej[kj]; }), gj = {}, hj = {};
fj.forEach(function (kj) { gj[kj] = 1; });
while (fj.length) { var ij = fj.shift(); dj[ij].forEach(function (kj) { var lj = cj(kj.para); if (hj[kj.t.id]) return; hj[kj.t.id] = kj; if (!gj[lj]) { gj[lj] = 1; fj.push(lj); } }); }
function jj(kj) { return Math.sqrt(Math.pow(kj.p2.x - kj.p1.x, 2) + Math.pow(kj.p2.y - kj.p1.y, 2) + Math.pow(kj.p2.z - kj.p1.z, 2)); }
bj.slice().sort(function (kj, lj) { return jj(lj) - jj(kj); }).forEach(function (kj) {
var lj = hj[kj.id]; if (!lj) return;
var mj = Mi(Oi(lj.de)), nj = Mi(Oi(lj.para)), oj = Math.hypot(nj[0] - mj[0], nj[1] - mj[1]); if (oj < Ni.minSeta) return;
var pj = (nj[0] - mj[0]) / oj, qj = (nj[1] - mj[1]) / oj, rj = (mj[0] + nj[0]) / 2, sj = (mj[1] + nj[1]) / 2;
if (!g().setaPermitida(kj, Vi, rj, sj)) return; Vi.push({ tipo: "seta", x: rj, y: sj });
var tj = /quente/.test(kj.sistema) ? Ni.corAQ : Ni.corAF, uj = Ni.seta;
Ki.cheio([[rj + pj * uj, sj + qj * uj], [rj - pj * uj * 0.6 - qj * uj * 0.55, sj - qj * uj * 0.6 + pj * uj * 0.55], [rj - pj * uj * 0.6 + qj * uj * 0.55, sj - qj * uj * 0.6 - pj * uj * 0.55]], tj);
});
})();
var Wi = {};
D(Li.trs).forEach(function (bj) {
var cj = Math.hypot(bj.p2.x - bj.p1.x, bj.p2.z - bj.p1.z), dj = Math.abs(bj.p2.y - bj.p1.y); if (cj > Ni.tolPrumo || dj < Ni.minVert) return;
var ej = Math.round(bj.p1.x / Ni.tolPrumo) + "|" + Math.round(bj.p1.z / Ni.tolPrumo), fj = Wi[ej] = Wi[ej] || { x: bj.p1.x, z: bj.p1.z, ys: [Ri] };
[bj.p1.y, bj.p2.y].forEach(function (gj) { if (gj > Ri - Ni.abaixoPiso) fj.ys.push(Math.min(gj, Li.yT)); });
});
var Xi = D(Li.trs).map(function (bj) { var cj = Mi(Oi(bj.p1)), dj = Mi(Oi(bj.p2)); return [cj[0], cj[1], dj[0], dj[1]]; }), Yi = [], Zi = [], _i = [];
D(Li.itens).forEach(function (bj) { if (bj.tipo === "conexao" && bj.p) Yi.push(Mi(bj.p)); }); D(Li.pontos).forEach(function (bj) { Yi.push(Mi(Oi(bj))); });
function $i(bj, cj) { return bj[0] < cj[2] && cj[0] < bj[2] && bj[1] < cj[3] && cj[1] < bj[3]; }
var aj = Object.keys(Wi).map(function (bj) {
var cj = Wi[bj], dj = cj.ys.sort(function (ij, jj) { return ij - jj; }).filter(function (ij, jj, kj) { return jj === 0 || ij - kj[jj - 1] > Ni.minIntervalo; });
function ej(ij) { return Mi(Oi({ x: cj.x, y: ij, z: cj.z }))[1]; }
var fj = L("0,00", Ni.texto) + Ni.folgaNumero, gj = [];
dj.forEach(function (ij) { if (!gj.length || Math.abs(ej(ij) - ej(gj[gj.length - 1])) >= fj) gj.push(ij); });
var hj = dj[dj.length - 1]; if (gj.length > 1 && gj[gj.length - 1] !== hj) gj[gj.length - 1] = hj;
return { g: cj, ys: gj, alt: gj[gj.length - 1] - gj[0] };
}).filter(function (bj) { return bj.ys.length > 1; }).sort(function (bj, cj) { return cj.ys.length - bj.ys.length || cj.alt - bj.alt; });
aj.forEach(function (bj) {
var cj = bj.g;
if (Zi.some(function (jj) { return Math.hypot(jj.g.x - cj.x, jj.g.z - cj.z) <= Ni.vizinhaM && bj.ys.every(function (kj) { return jj.ys.some(function (lj) { return Math.abs(lj - kj) <= Ni.mesmaAltura; }); }); })) return;
var dj = bj.ys.map(function (jj) { return Mi(Oi({ x: cj.x, y: jj, z: cj.z })); }), ej = null, fj = Ni.texto * 1.4;
Ni.lados.forEach(function (jj, kj) {
var lj = Ni.afasta * jj, mj = dj[0][0] + lj, nj = lj >= 0 ? b.delimCota.dentro : b.delimCota.fora, oj = lj >= 0 ? b.delimCota.fora : b.delimCota.dentro, pj = [mj - nj - 0.4, dj[dj.length - 1][1] - Ni.tique, mj + Math.max(oj, fj) + 0.4, dj[0][1] + Ni.tique], qj = kj * 0.5;
if (Mi.lim && (pj[0] < Mi.lim.x0 || pj[2] > Mi.lim.x1)) qj += 40;
_i.forEach(function (rj) { if ($i(rj, pj)) qj += 20; });
Xi.forEach(function (rj) { if (je(rj, [[pj[0], pj[1]], [pj[2], pj[1]], [pj[2], pj[3]], [pj[0], pj[3]]], 0)) qj += 3;
if (Math.abs(rj[0] - rj[2]) < Ni.tique && rj[0] > pj[0] - Ni.tique && rj[0] < pj[2] + Ni.tique && Math.min(rj[1], rj[3]) < pj[3] && Math.max(rj[1], rj[3]) > pj[1]) qj += Ni.sobreTubo; });
Yi.forEach(function (rj) { if (rj[0] > pj[0] - 1 && rj[0] < pj[2] + 1 && rj[1] > pj[1] && rj[1] < pj[3]) qj += 2; });
if (!ej || qj < ej.custo) ej = { custo: qj, dx: lj, bx: pj };
});
Zi.push(bj); _i.push(ej.bx);
var gj = ej.dx, hj = [dj[0][0] + gj, dj[0][1]], ij = [dj[dj.length - 1][0] + gj, dj[dj.length - 1][1]];
Ki.add('<line x1="' + G(hj[0]) + '" y1="' + G(hj[1]) + '" x2="' + G(ij[0]) + '" y2="' + G(ij[1]) + '" stroke="' + Ni.corCota + '" stroke-width="' + G(Ni.penaCota) + '" data-cam="HID-COTA"/>');
if (Ji.chk) Ji.chk.cotas.push([hj[0], hj[1], ij[0], ij[1]]);
dj.forEach(function (jj, kj) {
var lj = jj[0] + gj, mj = jj[1];
Ki.add('<line x1="' + G(lj - Ni.tique) + '" y1="' + G(mj + Ni.tique) + '" x2="' + G(lj + Ni.tique) + '" y2="' + G(mj - Ni.tique) + '" stroke="' + Ni.corCota + '" stroke-width="' + G(b.tiqueCota.mm) + '" data-cam="HID-COTA"/>');
var nj = gj >= 0 ? 1 : -1; Ki.add('<line x1="' + G(lj - nj * b.delimCota.dentro) + '" y1="' + G(mj) + '" x2="' + G(lj + nj * b.delimCota.fora) + '" y2="' + G(mj) + '" stroke="' + Ni.corCota + '" stroke-width="' + G(Ni.penaCota) + '" data-cam="HID-COTA"/>');
if (kj === 0) return;
var oj = J(bj.ys[kj] - bj.ys[kj - 1], 2), pj = (mj + dj[kj - 1][1]) / 2;
Ki.texto(lj + Ni.texto * 1.2, pj, String(oj), Ni.texto, { al: "C", rot: -90, cor: Ni.corCota, attr: ' data-cota-iso="1"' });
});
});
return _i;
}
function Ff(Ji) {
var Ki = z(), Li = null, Mi = null;
try { Li = Ki && Ki.acessorio ? Ki.acessorio(E(Ji.acessorio), Ji.variante || null, Ji.dn) : null; } catch (Oi) { Li = null; }
Mi = Li && Li.comercial && D(Li.comercial.fabricante)[0];
if (!Mi || !E(Mi.descricao).trim() || !E(Mi.fabricante).trim()) return "";
var Ni = E(Mi.descricao).trim(); if (/\d$/.test(Ni)) Ni += " mm";
return Ni + " - " + E(Mi.fabricante).trim().toUpperCase();
}
var Gf = [[/caixa[-_]?inspecao/, "a", "caixa de inspeção"], [/caixa[-_]?gordura/, "a", "caixa de gordura"], [/caixa[-_]?sifonada/, "a", "caixa sifonada"], [/caixa[-_]?(de[-_]?)?areia/, "a", "caixa de areia"], [/caixa-?d-?agua|reserv|cisterna/, "a", "caixa d'água"],
[/fossa|tanque-septico/, "a", "fossa séptica"], [/hidrometro/, "o", "hidrômetro"], [/aquecedor|boiler/, "o", "aquecedor"], [/pia-cozinha/, "a", "pia da cozinha"], [/m[aá]quina|lavar-roupa/, "a", "máquina de lavar"], [/tanque-lavar/, "o", "tanque"], [/ralo/, "o", "ralo"],
[/bacia/, "a", "bacia sanitária"], [/lavatorio|cuba/, "o", "lavatório"], [/misturador-embutir/, "o", "misturador do chuveiro"], [/chuveiro/, "o", "chuveiro"], [/torneira/, "a", "torneira"]];
function Hf(Ji, Ki) {
var Li = Ji.redeTotal || Ji.rede, Mi = {}, Ni = {}, Oi = {}, Pi = {}, Qi = {}, Ri = [], Si = {}, Ti = 200;
function Ui(Yi) { return Math.round(Yi.x * Ti) + "|" + Math.round(Yi.y * Ti) + "|" + Math.round(Yi.z * Ti); }
D(Ki.trs).forEach(function (Yi) { Mi[Yi.id] = 1; });
D(Li.trechos).forEach(function (Yi) { [Yi.p1, Yi.p2].forEach(function (Zi, _i) { var $i = Ui(Zi); (Ni[$i] = Ni[$i] || []).push({ t: Yi, ate: _i ? Yi.p1 : Yi.p2 }); }); });
D(Li.ligacoes).forEach(function (Yi) { if (Yi && Yi.trecho != null) (Oi[Yi.trecho] = Oi[Yi.trecho] || []).push(Yi); });
D(Ji.modelo && Ji.modelo.estado && Ji.modelo.estado.familias).forEach(function (Yi) { Pi[Yi.id] = Yi; });
D(Li.pecas).forEach(function (Yi) { Qi[Yi.id] = Yi; });
function Vi(Yi, Zi) {
var _i = null; D(Oi[Yi.id]).forEach(function ($i) {
if (_i || Math.hypot($i.x - Zi.x, $i.y - Zi.y, $i.z - Zi.z) > 0.12) return;
var aj = $i.tipo === "peca" ? E(Qi[$i.alvo] && Qi[$i.alvo].peca) : E(Pi[$i.famInst] && Pi[$i.famInst].famId); if (!aj) return;
for (var bj = 0; bj < Gf.length && !_i; bj++) if (Gf[bj][0].test(aj)) _i = Gf[bj];
});
return _i;
}
function Wi(Yi, Zi, _i) { return !_i || (Zi.y - Yi.y) * _i <= 1e-4; }
function Xi(Yi, Zi, _i, $i) {
var aj = [{ t: Yi, q: Zi }], bj = {}; bj[Yi.id] = 1;
while (aj.length) {
var cj = aj.shift(), dj = Vi(cj.t, cj.q); if (dj) return dj;
D(Ni[Ui(cj.q)]).forEach(function (ej) { if (bj[ej.t.id] || Mi[ej.t.id] || ej.t.sistema !== _i || !Wi(cj.q, ej.ate, $i)) return; bj[ej.t.id] = 1; aj.push({ t: ej.t, q: ej.ate }); });
}
return null;
}
D(Ki.itens).forEach(function (Yi) {
if (Yi.tipo !== "tubo" || !Yi.q1 || Yi.t.sistema === "ventilacao") return;
var Zi = Yi.t.inteiro || Yi.t, _i = /^agua/.test(Zi.sistema);
function $i(aj, bj, cj) { return cj || Math.abs(aj.y - bj.y) > 0.01; }
[[$i(Zi.p1, Yi.q1, Yi.ta > 1e-6), Yi.q1, Zi.p1, Zi.p2], [$i(Zi.p2, Yi.q2, Yi.tb < 1 - 1e-6), Yi.q2, Zi.p2, Zi.p1]].forEach(function (aj) {
var bj = aj[0], cj = null, dj = _i ? 0 : (aj[2].y <= aj[3].y + 1e-6 ? 1 : -1);
if (bj) cj = Xi(Zi, aj[2], Zi.sistema, dj);
else { var ej = D(Ni[Ui(aj[2])]).filter(function (ij) { return ij.t.id !== Zi.id && ij.t.sistema === Zi.sistema; }), fj = ej.filter(function (ij) { return !Mi[ij.t.id] && Wi(aj[2], ij.ate, dj); }); if (fj.length) cj = Xi(fj[0].t, fj[0].ate, Zi.sistema, dj); }
if (!cj) return;
var gj = _i ? !/d'água|hidrômetro|aquecedor/.test(cj[2]) : aj[2].y <= aj[3].y + 1e-6;
var hj = gj ? "Vai para " + cj[1] + " " + cj[2] : "Vem d" + cj[1] + " " + cj[2]; if (Si[hj]) return; Si[hj] = 1;
Ri.push({ s: hj, p: aj[1], de: aj[1] === Yi.q1 ? Yi.q2 : Yi.q1, vai: gj, id: Zi.id });
});
});
return Ri;
}
function If(Ji, Ki) { return Math.max(Ki * b.balaoItem.min, L(Ji, Ki) / 2 + b.balaoItem.folga); }
function Jf(Ji, Ki, Li) {
var Mi = {}, Ni = Ji.ix || {}, Oi = Ji.colunas || {}, Pi = Ni.tq || {}, Qi = Ni.prum || {};
D(Ki.itens).forEach(function (Ri) {
if (Ri.tipo !== "tubo" || !Ri.A || !Ri.t.vertical) return;
var Si = Ri.t, Ti = Qi[Si.id] || Pi[Si.id] || (Oi[Si.id] ? Oi[Si.id].nome : ""); if (!Ti || (/^SR-/.test(Ti) && !Ri.cortado)) return;
var Ui = (Ni[Si.sistema] || {})[Si.id], Vi = Ui && Ui.dn != null ? Ui.dn : Si.dn, Wi = Ri.A[1] < Ri.Bp[1] ? Ri.A : Ri.Bp, Xi = Mi[Ti];
if (Ri.cortado && Ji.raster && isFinite(Ki.yT)) { var Yi = Si.p1.y > Si.p2.y ? Si.p1 : Si.p2; Wi = Li(Ki.P({ x: Yi.x, y: Math.min(Yi.y, Ki.yT + b.perspTopo), z: Yi.z })); }
if (!Xi) Xi = Mi[Ti] = { s: Ti, dn: Vi, id: Si.id, p: Wi };
else { if (F(Vi, 0) > F(Xi.dn, 0)) Xi.dn = Vi; if (Wi[1] < Xi.p[1]) { Xi.p = Wi; Xi.id = Si.id; } }
});
D(Ki.trs).forEach(function (Ri) {
var Si = Ri.vertical ? Qi[Ri.id] || Pi[Ri.id] || (Oi[Ri.id] ? Oi[Ri.id].nome : "") : "", Ti = Si ? Mi[Si] : null, Ui = (Ni[Ri.sistema] || {})[Ri.id], Vi = Ui && Ui.dn != null ? Ui.dn : Ri.dn;
if (Ti && F(Vi, 0) > F(Ti.dn, 0)) Ti.dn = Vi;
});
return Object.keys(Mi).map(function (Ri) { var Si = Mi[Ri], Ti = l(Ni, Si.id); Si.sub = Ti ? "ø" + Ti : Si.dn == null ? "" : "ø" + Si.dn; return Si; });
}
function Kf(Ji) {
var Ki = [], Li = [];
function Mi(Ni) { Ki.push(Ni.u); Li.push(Ni.v); }
Ji.faces.forEach(function (Ni) { Ni.pts.forEach(Mi); }); Ji.piso.forEach(Mi);
Ji.itens.forEach(function (Ni) { if (Ni.pts) Ni.pts.forEach(Mi); if (Ni.a) { Mi(Ni.a); Mi(Ni.b); } if (Ni.p) Mi(Ni.p); });
Ji.loucas.forEach(function (Ni) { Mi(Ji.P({ x: Ni[0][0], y: Ni[0][1], z: Ni[0][2] })); });
return { u0: Math.min.apply(null, Ki), u1: Math.max.apply(null, Ki), v0: Math.min.apply(null, Li), v1: Math.max.apply(null, Li) };
}
function Lf(Ji) {
$(Ji.D, Ji.persp && Ji.persp.trs);
var Ki = Ji.D, Li = Ji.areaPersp || Ji.geo.area, Mi = Ki.E.T, Ni = g().K, Oi = Ji.persp, Pi = Ni.hPeq;
if (!Ji.codigoConexao && !Ji.semLegenda && Ji.numeracaoQuadro && !(Ji.cfg && Ji.cfg.baloesQuadro === false)) { Ji.codigoConexao = Ji.numeracaoQuadro; Ji.agruparBaloes = true; Ji.balaoDoQuadro = true; }
if (!Ji.semLegenda) W(Ki, Li.x + 4, Li.y + Li.h - b.perspLegenda - b.titulo + 2, Ji.titulo, "SEM ESCALA - isométrico 30°, vista " + (Oi.vistaNome || Oi.vista) + "; alturas em m do piso acabado");
var Qi = Kf(Oi), Ri = Qi.u0, Si = Qi.u1, Ti = Qi.v0, Ui = Qi.v1;
var Vi = Ji.raster || null;
if (Vi) { Ri = Vi.u0; Si = Vi.u1; Ti = Vi.v0; Ui = Vi.v1; }
var Wi = Ji.vistaIso && Vi ? (a.HidVistaIso || (typeof require === "function" ? require("./hidvistaiso.js") : null)) : null, Xi = Li;
if (Wi) Li = { x: Li.x + Wi.K.colW, y: Li.y, w: Li.w - 2 * Wi.K.colW, h: Li.h };
var Yi = Ji.semLegenda ? 0 : b.perspLegenda, Zi = Ji.semLegenda ? 0 : b.titulo, _i = Ji.perspKMax || b.perspKMax, $i = Ji.semLegenda ? (Ji.perspMargem != null ? Ji.perspMargem : b.perspMargem) : b.perspMargem;
var aj = Math.min((Li.w - 2 * $i) / Math.max(Si - Ri, 1e-6), (Li.h - Zi - Yi - 2 * $i) / Math.max(Ui - Ti, 1e-6), _i);
var bj = Li.x + (Li.w - (Si - Ri) * aj) / 2 - Ri * aj, cj = Li.y + $i + (Li.h - Zi - Yi - 2 * $i - (Ui - Ti) * aj) / 2 - Ti * aj;
function dj(Oj) { return [Oj.u * aj + bj, Oj.v * aj + cj]; }
var ej = [];
if (Vi) {
var fj = dj({ u: Ri, v: Ti }), gj = dj({ u: Si, v: Ui });
Ki.add('<rect x="' + G(fj[0]) + '" y="' + G(fj[1]) + '" width="' + G(gj[0] - fj[0]) + '" height="' + G(gj[1] - fj[1]) + '" fill="#ffffff" stroke="none"/>');
Ki.add('<image data-im="' + Vi.key + '" x="' + G(fj[0]) + '" y="' + G(fj[1]) + '" width="' + G(gj[0] - fj[0]) + '" height="' + G(gj[1] - fj[1]) + '" preserveAspectRatio="none" href="' + Vi.href + '"/>');
if (Ji.chk) Ji.chk.raster = (Ji.chk.raster || 0) + 1;
dj.lim = { x0: Li.x, x1: Li.x + Li.w }; ej = Ef(Ji, Ki, Oi, dj) || [];
} else {
Ki.add('<polygon points="' + Oi.piso.map(function (Oj) { var Pj = dj(Oj); return G(Pj[0]) + "," + G(Pj[1]); }).join(" ") + '" fill="none" stroke="' + b.isoRef.corParede + '" stroke-width="' + G(b.isoRef.penaParede) + '" data-cam="HID-CONTEXTO"/>');
Oi.faces.sort(function (Oj, Pj) { return Oj.d - Pj.d; }).forEach(function (Oj) {
Ki.add('<polygon points="' + Oj.pts.map(function (Pj) { var Qj = dj(Pj); return G(Qj[0]) + "," + G(Qj[1]); }).join(" ") + '" fill="none" stroke="' + b.isoRef.corParede + '" stroke-width="' + G(b.isoRef.penaParede) + '" data-cam="HID-CONTEXTO"/>');
});
Oi.loucas.forEach(function (Oj) { var Pj = dj(Oi.P({ x: Oj[0][0], y: Oj[0][1], z: Oj[0][2] })), Qj = dj(Oi.P({ x: Oj[1][0], y: Oj[1][1], z: Oj[1][2] })); Ki.linha(Pj[0], Pj[1], Qj[0], Qj[1], "HID-LOUCA"); });
}
var hj = [], ij = [], jj = [], kj = [], lj = [], mj = [];
function nj(Oj) { for (var Pj = 0; Pj < mj.length; Pj++) if (mj[Pj].id === Oj) { mj.splice(Pj, 1); return; } }
function oj(Oj) { var Pj = Ki.E.camadas["HID-" + (O[Oj] || "AF") + "-TUBO"]; return Pj ? Pj.cor : "#000"; }
function pj(Oj) { var Pj = Oj.map(function (Rj) { return Rj[0]; }), Qj = Oj.map(function (Rj) { return Rj[1]; }); jj.push({ tipo: "obst", x: 0, y: 0, r: 0, camada: "HID-SIMBOLO", box: [Math.min.apply(null, Pj), Math.min.apply(null, Qj), Math.max.apply(null, Pj), Math.max.apply(null, Qj)], id: "obst" + jj.length, desenhado: true }); }
ej.forEach(function (Oj) { pj([[Oj[0], Oj[1]], [Oj[2], Oj[3]]]); jj[jj.length - 1].cota = true; });
D(Oi.volumes).forEach(function (Oj) {
if (Oj.tipo !== "caixa" && Oj.tipo !== "reservatorio") return;
var Pj = [], Qj; for (Qj = 0; Qj + 2 < Oj.pos.length; Qj += 3) Pj.push(dj(Oi.P({ x: Oj.pos[Qj], y: Oj.pos[Qj + 1], z: Oj.pos[Qj + 2] })));
if (Pj.length) { pj(Pj); jj[jj.length - 1].volume = true; }
});
Oi.itens.sort(function (Oj, Pj) { return Oj.d - Pj.d; }).forEach(function (Oj) {
if (Oj.tipo === "louca") { Ki.add('<polygon points="' + Oj.pts.map(function (nk) { var ok = dj(nk); return G(ok[0]) + "," + G(ok[1]); }).join(" ") + '" fill="#ffffff" fill-opacity="' + b.perspAlfaLouca + '" stroke="' + b.arq.louca + '" stroke-width="' + G(b.contornoTubo * 1.4) + '" data-cam="HID-CONTEXTO"/>'); return; }
if (Oj.tipo === "peca") { var Pj = Oj.pts.map(dj); if (!Vi) { fb(Ki, Pj, "#ffffff", "#444444", b.contornoTubo * 1.4, "HID-CONEXAO"); D(Oj.grade).forEach(function (nk) { var ok = dj(nk[0]), pk = dj(nk[1]); Ki.linha(ok[0], ok[1], pk[0], pk[1], "HID-CONEXAO"); }); } pj(Pj);
var Qj = Pj.reduce(function (nk, ok) { return [nk[0] + ok[0] / Pj.length, nk[1] + ok[1] / Pj.length]; }, [0, 0]);
if (Ji.codigoConexao && Oj.k) { var Rj = Ji.codigoConexao(Oj.k); if (Rj) mj.push({ cod: Rj, p: Qj, id: Oj.k.id, d0: b.perspD0 * 3 }); }
if (Ji.destaque && Oj.k) { var Sj = Ji.destaque(Oj.k, "peca"); if (Sj && Ji.agruparBaloes && Ji.codigoConexao) { var Tj = Ji.codigoConexao(Oj.k); if (Tj) { Sj = Tj + "  " + Sj; nj(Oj.k.id); } } if (Sj) lj.push({ s: Sj, h: Pi, tipo: "destaque", camada: "HID-TEXTO", trecho: Oj.k.id + "-dt", anchors: [Qj], prio: 2, chamadaMin: 0, d0: b.perspD0 * 5 }); }
return; }
if (Oj.tipo === "conexao") { var Uj = dj(Oj.p), Vj = Math.max(Oj.r * aj, b.perspMin); pj([[Uj[0] - Vj, Uj[1] - Vj], [Uj[0] + Vj, Uj[1] + Vj]]); if (!Vi) Ki.add('<circle cx="' + G(Uj[0]) + '" cy="' + G(Uj[1]) + '" r="' + G(Vj) + '" fill="#ffffff" stroke="#000" stroke-width="' + G(b.contornoTubo * 2) + '" data-cam="HID-CONEXAO"/>');
if (Ji.codigoConexao && Oj.cx) { var Wj = Ji.codigoConexao(Oj.cx); if (Wj) mj.push({ cod: Wj, p: Uj, id: Oj.cx.id, d0: Vj + b.perspD0 }); }
if (Ji.destaque && Oj.cx) { var Xj = Ji.destaque(Oj.cx, "cx"); if (Xj && Ji.agruparBaloes && Ji.codigoConexao) { var Yj = Ji.codigoConexao(Oj.cx); if (Yj) { Xj = Yj + "  " + Xj; nj(Oj.cx.id); } } if (Xj) lj.push({ s: Xj, h: Pi, tipo: "destaque", camada: "HID-TEXTO", trecho: Oj.cx.id + "-dt", anchors: [Uj], prio: 2, chamadaMin: 0, d0: Vj + b.perspD0 * 4 }); }
return; }
var Zj = dj(Oj.a), _j = dj(Oj.b), $j = _j[0] - Zj[0], ak = _j[1] - Zj[1], bk = Math.sqrt($j * $j + ak * ak); if (bk < 1e-6) return;
var ck = Math.max(Oj.de * aj, b.perspMin) / 2, dk = -ak / bk * ck, ek = $j / bk * ck;
var fk = [[Zj[0] + dk, Zj[1] + ek], [_j[0] + dk, _j[1] + ek], [_j[0] - dk, _j[1] - ek], [Zj[0] - dk, Zj[1] - ek]];
if (!Vi) fb(Ki, fk, Bb(Ji)[Oj.t.id] || oj(Oj.t.sistema), "#000", b.contornoTubo, "HID-" + (O[Oj.t.sistema] || "AF") + "-TUBO");
for (var gk = 0; gk < 4; gk++) { var hk = fk[gk], ik = fk[(gk + 1) % 4]; hj.push([hk[0], hk[1], ik[0], ik[1]]); Ji.chk.tubos.push([hk[0], hk[1], ik[0], ik[1]]); }
if (Oj.cortado) {
var jk = Zj[1] < _j[1] ? Zj : _j, kk = g().K.quebraTam;
Ki.linha(jk[0] - kk, jk[1] + kk * 0.4, jk[0] + kk, jk[1] - kk * 0.4, "HID-SIMBOLO"); Ki.linha(jk[0] - kk, jk[1] + kk, jk[0] + kk, jk[1] + kk * 0.2, "HID-SIMBOLO");
pj([[jk[0] - kk, jk[1] - kk], [jk[0] + kk, jk[1] + kk]]); jj[jj.length - 1].quebra = true;
}
if (Oj.cortadoBaixo) {
var lk = Zj[1] < _j[1] ? _j : Zj, mk = g().K.quebraTam;
Ki.linha(lk[0] - mk, lk[1] - mk * 0.2, lk[0] + mk, lk[1] - mk, "HID-SIMBOLO"); Ki.linha(lk[0] - mk, lk[1] + mk * 0.4, lk[0] + mk, lk[1] - mk * 0.4, "HID-SIMBOLO");
pj([[lk[0] - mk, lk[1] - mk], [lk[0] + mk, lk[1] + mk]]);
}
Oj.A = Zj; Oj.Bp = _j; Oj.Ls = bk;
});
(function () {
var Oj = Ji.agruparBaloes ? (Ji.raiosBalao || [12, 18, 26, 38, 56]) : [0], Pj = [];
for (var Qj = 0; Qj < Oj.length; Qj++) {
Pj = [];
mj.forEach(function (Rj) {
var Sj = null;
if (Oj[Qj] > 0) Pj.forEach(function (Tj) { if (!Sj && Tj.cod === Rj.cod && Math.hypot(Tj.p[0] - Rj.p[0], Tj.p[1] - Rj.p[1]) <= Oj[Qj]) Sj = Tj; });
if (Sj) { Sj.n++; Sj.ids.push(Rj.id); Sj.pts.push(Rj.p); } else Pj.push({ cod: Rj.cod, p: Rj.p, n: 1, ids: [Rj.id], pts: [Rj.p], d0: Rj.d0 });
});
if (Pj.length <= (Ji.maxBaloes || 15)) break;
}
Ji.nBaloes = Pj.length; Ji.nBaloesPecas = mj.length;
Pj.forEach(function (Rj) {
var Sj = Rj.n > 1 ? Rj.cod + " x" + Rj.n : Rj.cod;
lj.push({ s: Sj, cod: Rj.cod, n: Rj.n, ids: Rj.ids, pts: Rj.pts, h: Pi, tipo: "codigo", rBox: If(Sj, Pi), camada: "HID-TEXTO", trecho: Rj.ids[0], anchors: [Rj.p], prio: 1, chamadaMin: b.chamadaPlanta, d0: Rj.d0 });
});
})();
var qj = fa(Oi.trs, Ji.ix, Ni), rj = t(), sj = !!(Ji.cfg && Ji.cfg.mostrarCalculo === true);
var tj = D(Oi.trs).some(function (Oj) { return /^agua/.test(Oj.sistema); });
Oi.itens.forEach(function (Oj) {
if (Oj.tipo !== "tubo" || !Oj.A) return;
var Pj = Oj.t, Qj = Pj.vertical, Rj = Tf(Pj.p1, Pj.p2);
if (Qj ? Rj < b.perspVertMin : !qj[Pj.id]) return;
var Sj = (Ji.ix[Pj.sistema] || {})[Pj.id], Tj = Sj && Sj.dn != null ? Sj.dn : Pj.dn, Uj = O[Pj.sistema] || "";
var Vj = Uj + " " + q(Pj, Sj, true);
if (sj && /^esgoto$/.test(Pj.sistema) && Sj && Sj.uhc != null) Vj += "  UHC(" + J(Sj.uhc, b.calc.casasUhc).replace(/,0+$/, "") + ")";
void rj; void Tj;
if (Oi.porFora && Oi.porFora[Pj.id]) Vj += " (por fora da parede)";
lj.push({ s: Vj, h: Pi, tipo: "dn", camada: "HID-TEXTO", trecho: Pj.id, anchors: Ni.ancoras.map(function (Wj) { return [Oj.A[0] + (Oj.Bp[0] - Oj.A[0]) * Wj, Oj.A[1] + (Oj.Bp[1] - Oj.A[1]) * Wj]; }), prio: 3, comprimento: Oj.Ls, chamadaMin: b.chamadaPlanta, d0: b.perspD0 });
});
var uj = Hf(Ji, Oi).map(function (Oj) {
var Pj = dj(Oi.P(Oj.p)), Qj = dj(Oi.P(Oj.de)), Rj = Pj[0] - Qj[0], Sj = Pj[1] - Qj[1], Tj = Math.sqrt(Rj * Rj + Sj * Sj); if (Tj < 1e-6) return null;
var Uj = Rj / Tj * (Oj.vai ? 1 : -1), Vj = Sj / Tj * (Oj.vai ? 1 : -1), Wj = Oj.vai ? Pj : [Pj[0] + Rj / Tj * 3, Pj[1] + Sj / Tj * 3];
return { q: Oj, seta: [[Wj[0] + Uj * 3, Wj[1] + Vj * 3], [Wj[0] - Vj * 1.1, Wj[1] + Uj * 1.1], [Wj[0] + Vj * 1.1, Wj[1] - Uj * 1.1]], rot: [Pj[0] + Rj / Tj * 3, Pj[1] + Sj / Tj * 3] };
}).filter(Boolean);
Jf(Ji, Oi, dj).forEach(function (Oj) {
var Pj = b.balaoCol.hIso , Qj = Math.hypot(Math.max(L(Oj.s, Pj), L(Oj.sub, Pj)) / 2, b.balaoCol.folgaTxt + Pj) + b.balaoCol.minLado / 2, Rj = Oj.p[1];
uj.forEach(function (Uj) { Uj.seta.forEach(function (Vj) { if (Math.abs(Vj[0] - Oj.p[0]) < Qj && Vj[1] < Rj && Vj[1] > Oj.p[1] - 2 * Qj) Rj = Vj[1]; }); });
var Sj = [Oj.p[0] - Qj, Rj - 2 * Qj, Oj.p[0] + Qj, Rj];
var Tj = Sj[1] >= Xi.y && Sj[0] >= Xi.x && Sj[2] <= Xi.x + Xi.w && !jj.some(function (Uj) { return Uj.box && !Uj.quebra && Uj.box[0] < Sj[2] && Uj.box[2] > Sj[0] && Uj.box[1] < Sj[3] - 0.1 && Uj.box[3] > Sj[1]; }) && !ej.some(function (Uj) { return Uj[0] < Sj[2] && Uj[2] > Sj[0] && Uj[1] < Sj[3] && Uj[3] > Sj[1]; });
if (Tj) Tj = !D(Oi.itens).some(function (Uj) { return Uj.tipo === "tubo" && Uj.A && mb(Oj.p[0], Rj - Qj, [Uj.A[0], Uj.A[1], Uj.Bp[0], Uj.Bp[1]]) < Qj - 0.3; });
if (!Tj) { lj.push({ s: Oj.s, sub: Oj.sub, h: Pj, tipo: "coluna", rBox: Qj, camada: "HID-TEXTO", trecho: Oj.id + "-col", anchors: [Oj.p], prio: 0, chamadaMin: b.chamadaPlanta, d0: b.perspD0 }); return; }
aa(Ki, { linhas: [], simbolos: [], textos: [{ tipo: "coluna", s: Oj.s, sub: Oj.sub, h: Pj, rBox: Qj, box: Sj }] }, 0, 0, Ji.chk);
jj.push({ tipo: "tag-coluna", x: Oj.p[0], y: Oj.p[1] - Qj, r: 0, camada: "HID-SIMBOLO", box: Sj, id: Oj.id + "-col", desenhado: true });
});
uj.forEach(function (Oj) {
Ki.cheio(Oj.seta, "#000000");
lj.push({ s: Oj.q.s, h: Pi, tipo: "destino", camada: "HID-TEXTO", trecho: Oj.q.id + "-dest", anchors: [Oj.rot], prio: 0, chamadaMin: b.chamadaPlanta, d0: b.perspD0 * 2 });
});
var vj = {};
Oi.pontos.forEach(function (Oj) {
if (vj[Oj.alvo]) return; vj[Oj.alvo] = 1;
if (Oi.yT != null && Oj.y > Oi.yT + Ni.tolPiso_m) return;
var Pj = dj(Oi.P(Oj)), Qj = Oj.y - Oi.pv.cota, Rj = Ji.nomeAp(Oj.famInst);
jj.push({ tipo: "ponto", x: Pj[0], y: Pj[1], r: Ni.rPonto, camada: "HID-SIMBOLO", box: [Pj[0] - Ni.rPonto, Pj[1] - Ni.rPonto, Pj[0] + Ni.rPonto, Pj[1] + Ni.rPonto], id: Oj.alvo });
lj.push({ s: (Rj ? Rj + "  " : "") + (Qj >= 0 ? "+" : "") + J(Qj, 2), h: Pi, tipo: "aparelho", camada: "HID-TEXTO", trecho: Oj.trecho, anchors: [Pj], prio: 0, chamadaMin: b.chamadaPlanta, d0: b.perspD0 });
var Sj = D(Oi.trs).some(function (Uj) { return Uj.id === Oj.trecho && /^agua/.test(Uj.sistema); }), Tj = sj && tj && Sj ? s(Ji.ix, Oj.famInst) : null;
if (Tj) lj.push({ s: Tj, h: Pi, tipo: "aparelho", camada: "HID-TEXTO", trecho: Oj.trecho + "-pr", anchors: [Pj], prio: 1, chamadaMin: b.chamadaPlanta, d0: b.perspD0 * b.calc.afasta });
});
Oi.acess.forEach(function (Oj) {
if (Oi.yT != null && Oj.centro.y > Oi.yT + Ni.tolPiso_m) return;
var Pj = dj(Oi.P(Oj.centro)), Qj = Oj.centro.y - Oi.pv.cota;
if (Vi) { var Rj = Math.max(Ni.regC / 2, aj * b.regFoto_m); pj([[Pj[0] - Rj, Pj[1] - Rj], [Pj[0] + Rj, Pj[1] + Rj]]); }
if (!Vi) {
var Sj = [1, 0], Tj = 1e9, Uj = Ni.regC / 2; Oi.itens.forEach(function (Xj) { if (Xj.tipo !== "tubo" || !Xj.A || !(Xj.Ls > 0)) return; var Yj = mb(Pj[0], Pj[1], [Xj.A[0], Xj.A[1], Xj.Bp[0], Xj.Bp[1]]); if (Xj.t.id === Oj.trecho || (Xj.t.inteiro && Xj.t.inteiro.id === Oj.trecho)) Yj = Math.min(Yj, 0) - 1; if (Yj < Tj - 0.01) { Tj = Yj; Sj = [(Xj.Bp[0] - Xj.A[0]) / Xj.Ls, (Xj.Bp[1] - Xj.A[1]) / Xj.Ls]; } });
var Vj = Sj[0] > 0 ? [Sj[1], -Sj[0]] : [-Sj[1], Sj[0]]; ca(Ki, Oj.acessorio, Pj[0], Pj[1], Uj, Sj); pj([[Pj[0] - Uj, Pj[1] - Uj], [Pj[0] + Uj, Pj[1] + Uj], [Pj[0] + Vj[0] * Uj * 2.8, Pj[1] + Vj[1] * Uj * 2.8]]);
}
lj.push({ s: E(({ registro_gaveta: "RG", registro_esfera: "RE", registro_pressao: "RP", valvula_retencao: "VR" })[Oj.acessorio] || "RG") + "  " + (Qj >= 0 ? "+" : "") + J(Qj, 2), h: Pi, tipo: "registro", camada: "HID-TEXTO", trecho: Oj.id, anchors: [Pj], prio: 1, chamadaMin: b.chamadaPlanta, d0: b.perspD0 });
var Wj = Ji.cfg && Ji.cfg.chamadaProduto === true ? Ff(Oj) : ""; if (Wj) lj.push({ s: Wj, h: Pi, tipo: "produto", camada: "HID-TEXTO", trecho: Oj.id + "-produto", anchors: [Pj], prio: 2, chamadaMin: b.chamadaPlanta, d0: b.perspD0 * 1.6 });
});
if (sj && tj && Ji.nosCriticos && Ji.nosCriticos.length && i()) {
var wj = {}; Oi.itens.forEach(function (Oj) { if (Oj.tipo === "tubo" && Oj.A) wj[Oj.t.id] = Oj; });
var xj = {}; Oi.pontos.forEach(function (Oj) { xj[Oj.famInst] = dj(Oi.P(Oj)); });
i().rotulosDosNos(Ji.nosCriticos, { temTrecho: function (Oj) { return !!wj[Oj]; }, ancoraPonto: function (Oj) { return xj[Oj] || null; },
ancoraTrecho: function (Oj) { var Pj = wj[Oj]; return Pj ? [(Pj.A[0] + Pj.Bp[0]) / 2, (Pj.A[1] + Pj.Bp[1]) / 2] : null; } }).forEach(function (Oj) {
var Pj = Math.min(Math.max(b.calc.noMinW, Li.w * 0.4), b.calc.noMaxW), Qj = [], Rj = "";
if (L(Oj.s, Pi) > Pj) { Oj.s.split(/\s{2,}/).forEach(function (Sj) { var Tj = Rj ? Rj + "  " + Sj : Sj; if (Rj && L(Tj, Pi) > Pj) { Qj.push(Rj); Rj = Sj; } else Rj = Tj; }); if (Rj) Qj.push(Rj); }
lj.push({ evitaTexto: true, linhas: Qj.length > 1 ? Qj : undefined, s: Oj.s, h: Pi, tipo: "no_critico", camada: "HID-TEXTO", trecho: Oj.no.trecho + "-no-" + Oj.no.tipo, anchors: Oj.anchors, prio: 1, chamadaMin: b.chamadaPlanta, d0: b.perspD0 * b.calc.afasta * 1.6 });
});
}
var yj = Oi.piso.map(dj).sort(function (Oj, Pj) { return Pj[1] - Oj[1]; }), zj = yj[0];
Ki.cheio([[zj[0], zj[1]], [zj[0] - b.perspNivel, zj[1] - b.perspNivel * 1.6], [zj[0] + b.perspNivel, zj[1] - b.perspNivel * 1.6]], "#000");
lj.push({ s: "PISO ACABADO " + (Oi.pv.cota > 0 ? "+" : Oi.pv.cota < 0 ? "" : "±") + J(Oi.pv.cota, 2), h: Pi, tipo: "nivel", camada: "HID-TEXTO", trecho: "piso", anchors: [[zj[0], zj[1] - b.perspNivel]], prio: 0, d0: b.perspD0 });
if (Wi) {
var Aj = dj({ u: Ri, v: Ti }), Bj = dj({ u: Si, v: Ui }), Cj = F(Ji.vistaIso.hidIso && Ji.vistaIso.hidIso.k, null);
var Dj = { x0: Aj[0], y0: Aj[1], x1: Bj[0], y1: Bj[1] };
if (hj.length) { var Ej = [], Fj = []; hj.forEach(function (Oj) { Ej.push(Oj[0], Oj[2]); Fj.push(Oj[1], Oj[3]); }); Dj = { x0: Math.max(Aj[0], Math.min.apply(null, Ej)), y0: Math.max(Aj[1], Math.min.apply(null, Fj)), x1: Math.min(Bj[0], Math.max.apply(null, Ej)), y1: Math.min(Bj[1], Math.max.apply(null, Fj)) }; }
var Gj = Wi.compor(Ki, Ji.vistaIso, { pend: lj, obst: jj.filter(function (Oj) { return Oj.box; }).map(function (Oj) { return Oj.box; }), seg: hj, area: Xi, bbox: Dj, larg: L, escala: Cj ? aj / Cj : 1 });
Ji.vistaRes = Gj; Ji.kUsado = aj; Gj.avisos.forEach(function (Oj) { Ji.avisos.push("Vista " + (Ji.vistaIso.nome || "") + ": " + Oj); });
} else {
var Hj = { x0: Xi.x, y0: Xi.y, x1: Xi.x + Xi.w, y1: Xi.y + Xi.h - Zi - Yi };
lj = g().distribuir(lj, jj, ij, kj, hj, { lim: Hj, louca: Oi.loucas.map(function (Oj) { var Pj = dj(Oi.P({ x: Oj[0][0], y: Oj[0][1], z: Oj[0][2] })), Qj = dj(Oi.P({ x: Oj[1][0], y: Oj[1][1], z: Oj[1][2] })); return [Pj[0], Pj[1], Qj[0], Qj[1]]; }) });
g().afastar(lj, jj, ij, kj, hj, Ji.avisos, Hj);
aa(Ki, { linhas: ij, simbolos: jj, textos: kj }, 0, 0, Ji.chk);
if (Ji.codigoConexao) kj.forEach(function (Oj) { if (Oj.tipo === "codigo") Ki.circ(Oj.x, Oj.y - 0.37 * Oj.h, If(Oj.s, Oj.h), "HID-SIMBOLO"); });
if (Ji.balaoDoQuadro) kj.forEach(function (Oj) { if (Oj.tipo === "codigo" && Oj.pts && Oj.pts.length > 1) Oj.pts.slice(1).forEach(function (Pj) {
var Qj = Oj.y - 0.37 * Oj.h, Rj = me(Ki.caixas || [], Oj.x, Qj, Pj[0], Pj[1]);
if (!Rj) { Ji.chamadasOmitidas = (Ji.chamadasOmitidas || 0) + 1; if (Ji.chk) Ji.chk.chamadasOmitidas = (Ji.chk.chamadasOmitidas || 0) + 1; return; }
for (var Sj = 0; Sj + 1 < Rj.length; Sj++) { Ki.linha(Rj[Sj][0], Rj[Sj][1], Rj[Sj + 1][0], Rj[Sj + 1][1], "HID-CHAMADA", Sj ? ' data-chamada-cotovelo="1"' : ' data-chamada-grupo="1"'); if (Ji.chk) (Ji.chk.chamadas = Ji.chk.chamadas || []).push([Rj[Sj][0], Rj[Sj][1], Rj[Sj + 1][0], Rj[Sj + 1][1]]); }
}); });
}
if (!Ji.semLegenda) {
var Ij = Li.y + Li.h - Yi + Mi.nota, Jj = Li.x + 4, Kj = [], Lj = {};
Oi.trs.forEach(function (Oj) { if (Kj.indexOf(Oj.sistema) < 0) Kj.push(Oj.sistema); });
Ki.texto(Jj, Ij, "SISTEMAS NESTA PERSPECTIVA", Pi, { peso: 0.2 });
if (Ji.balaoDoQuadro && Ji.nBaloes > 0) Ki.texto(Jj + L("SISTEMAS NESTA PERSPECTIVA", Pi) + 8, Ij, "BALÃO = Nº DO ITEM NO QUADRO DE MATERIAIS (mesma quantidade do orçamento)", Pi, { peso: 0.2 });
var Mj = Jj;
Sf.filter(function (Oj) { return Kj.indexOf(Oj) >= 0; }).forEach(function (Oj) {
fb(Ki, [[Mj, Ij + Pi * 0.9], [Mj + b.quadro.icone, Ij + Pi * 0.9], [Mj + b.quadro.icone, Ij + Pi * 1.5], [Mj, Ij + Pi * 1.5]], oj(Oj), "#000", b.contornoTubo, "HID-LEGENDA");
var Pj = (O[Oj] || "") + " " + (Md[Oj] || Oj).toLowerCase(); Ki.texto(Mj + b.quadro.icone + 1.5, Ij + Pi * 1.55, Pj, Pi, {}); Mj += b.quadro.icone + 4 + L(Pj, Pi);
});
Oi.itens.forEach(function (Oj) {
if (Oj.tipo === "conexao") Lj["cx-joelho90|Conexão (joelho, tê, junção, luva)"] = 1;
if (Oj.tipo === "peca") Lj["pc-caixa|" + (w() ? w().rotuloPeca(Oj.k) || "Caixa / ralo" : "Caixa / ralo")] = 1;
});
Oi.pontos.forEach(function (Oj) { var Pj = null; D(Ji.modelo.estado.familias).forEach(function (Qj) { if (Qj.id === Oj.famInst) Pj = Qj; }); if (Pj) Lj["fam-" + E(Pj.famId).replace(/^hid-/, "") + "|" + (Ji.nomeAp(Oj.famInst) || "") + " " + Uf(Pj.famId)] = 1; });
if (Oi.acess.length) Lj["ac-registro|Registro (RG gaveta / RP pressão)"] = 1;
var Nj = Ij + Pi * 3.2; Ki.texto(Jj, Nj, "PEÇAS", Pi, { peso: 0.2 }); Mj = Jj; Nj += Pi * 0.6;
Object.keys(Lj).forEach(function (Oj) {
var Pj = Oj.split("|")[0], Qj = Oj.split("|")[1], Rj = b.quadro.icone + 4 + L(Qj, Pi);
if (Mj + Rj > Li.x + Li.w - 2) { Mj = Jj; Nj += Pi * 2.2; }
Ld(Ki, Pj, "", Mj, Nj, b.quadro.icone, Pi * 1.6); Ki.texto(Mj + b.quadro.icone + 1.5, Nj + Pi * 1.15, Qj, Pi, {}); Mj += Rj + 3;
});
}
Ji.prims.push({ linhas: ij, simbolos: jj, textos: kj, trechos: Oi.trs.map(function (Oj) { return Oj.id; }) });
return { escala: "SEM ESCALA" };
}
function Mf(Ji) { return D(Ji && Ji.trechos).some(function (Ki) { return /^pisc_/.test(Ki.sistema); }); }
function Nf(Ji) { var Ki = c.ang * Math.PI / 180; return { u: (Ji.x - Ji.z) * Math.cos(Ki), v: (Ji.x + Ji.z) * Math.sin(Ki) - Ji.y, d: Ji.x + Ji.y + Ji.z }; }
function Of(Ji) {
var Ki = {}, Li = c.tolNo;
Ji.forEach(function (Vi) { Ki[Vi.id] = Vi.id; });
function Mi(Vi) { while (Ki[Vi] !== Vi) { Ki[Vi] = Ki[Ki[Vi]]; Vi = Ki[Vi]; } return Vi; }
function Ni(Vi, Wi) { return Math.abs(Vi.x - Wi.x) <= Li && Math.abs(Vi.y - Wi.y) <= Li && Math.abs(Vi.z - Wi.z) <= Li; }
for (var Oi = 0; Oi < Ji.length; Oi++) for (var Pi = Oi + 1; Pi < Ji.length; Pi++) {
var Qi = Ji[Oi], Ri = Ji[Pi];
if (Qi.sistema !== Ri.sistema || String(Qi.dn) !== String(Ri.dn)) continue;
if (Ni(Qi.p1, Ri.p1) || Ni(Qi.p1, Ri.p2) || Ni(Qi.p2, Ri.p1) || Ni(Qi.p2, Ri.p2)) Ki[Mi(Qi.id)] = Mi(Ri.id);
}
var Si = {}, Ti = {};
Ji.forEach(function (Vi) { (Si[Mi(Vi.id)] = Si[Mi(Vi.id)] || []).push(Vi); });
function Ui(Vi) { return { x: (Vi.p1.x + Vi.p2.x) / 2, y: (Vi.p1.y + Vi.p2.y) / 2, z: (Vi.p1.z + Vi.p2.z) / 2 }; }
Object.keys(Si).forEach(function (Vi) {
var Wi = Si[Vi].slice().sort(function (Yi, Zi) { return Tf(Zi.p1, Zi.p2) - Tf(Yi.p1, Yi.p2); }), Xi = [];
Wi.forEach(function (Yi, Zi) {
var _i = Tf(Yi.p1, Yi.p2); if (_i < c.minRot) return;
var $i = Ui(Yi);
if (Zi === 0 || (_i >= c.extraMin && Xi.every(function (aj) { return Tf(aj, $i) > c.extraDist; }))) { Ti[Yi.id] = true; Xi.push($i); }
});
});
return Ti;
}
function Pf(Ji) { var Ki = E(Ji && Ji.inst && Ji.inst.Produto).trim(); return Ki ? Ki.toUpperCase() : ""; }
function Qf(Ji, Ki) {
var Li = Ji.p2.x - Ji.p1.x, Mi = Ji.p2.z - Ji.p1.z, Ni = 0, Oi = 1, Pi = [-Li, Li, -Mi, Mi], Qi = [Ji.p1.x - Ki.x0, Ki.x1 - Ji.p1.x, Ji.p1.z - Ki.z0, Ki.z1 - Ji.p1.z];
for (var Ri = 0; Ri < 4; Ri++) {
if (Math.abs(Pi[Ri]) < 1e-12) { if (Qi[Ri] < 0) return null; } else { var Si = Qi[Ri] / Pi[Ri]; if (Pi[Ri] < 0) { if (Si > Oi) return null; if (Si > Ni) Ni = Si; } else { if (Si < Ni) return null; if (Si < Oi) Oi = Si; } }
}
if (Oi - Ni < 1e-9) return null;
function Ti(Wi) { return { x: Ji.p1.x + (Ji.p2.x - Ji.p1.x) * Wi, y: Ji.p1.y + (Ji.p2.y - Ji.p1.y) * Wi, z: Ji.p1.z + (Ji.p2.z - Ji.p1.z) * Wi }; }
var Ui = {}; for (var Vi in Ji) if (Object.prototype.hasOwnProperty.call(Ji, Vi)) Ui[Vi] = Ji[Vi]; Ui.p1 = Ti(Ni); Ui.p2 = Ti(Oi); return Ui;
}
function Rf(Ji) {
var Ki = Ji.D, Li = Ji.geo.area, Mi = g().K, Ni = Mi.hPeq, Oi = Ki.E.T, Pi = Ji.modelo.estado, Qi = Ji.modelo.avaliarFam, Ri = Ji.AP;
var Si = D(Ji.rede.trechos).filter(function (Dj) { return /^pisc_/.test(Dj.sistema) && Dj.p1 && Dj.p2; });
var Ti = D(Ji.rede.conexoes).filter(function (Dj) { return /^pisc_/.test(Dj.sistema); });
var Ui = D(Pi && Pi.familias).filter(function (Dj) { return /^hid-pisc-/.test(E(Dj.famId)); });
var Vi = d("HidPiscina", "./hidpiscina.js"), Wi = null;
try { var Xi = Vi && Vi.reconhecer ? Vi.reconhecer(Pi, {}) : null; D(Xi && Xi.piscinas).forEach(function (Dj) { if (!Wi && Dj && Dj.ok !== false && D(Dj.contorno).length >= 3) Wi = Dj; }); } catch (Dj) { Wi = null; }
var Yi = Wi && isFinite(Wi.yBorda) ? Wi.yBorda : 0, Zi = c.sis.filter(function (Dj) { return Si.some(function (Ej) { return Ej.sistema === Dj; }); });
function _i(Dj) { var Ej = Math.round((Dj - Yi) * 100) / 100; return (Ej > 0 ? "+" : (Ej < 0 ? "" : "±")) + J(Ej, 2); }
var $i = c.vistaDir, aj = null;
if (Wi) {
var bj = Wi.eixo && Wi.eixo.u ? Wi.eixo.u : { x: 1, z: 0 }, cj = Wi.eixo && isFinite(Wi.eixo.s0) ? Wi.eixo.s0 : 0, dj = Wi.eixo && isFinite(Wi.eixo.s1) ? Wi.eixo.s1 : 1, ej = isFinite(Wi.yAgua) ? Wi.yAgua : Yi;
var fj = isFinite(Wi.profRasa) ? Wi.profRasa : Wi.profMedia, gj = isFinite(Wi.profFunda) ? Wi.profFunda : Wi.profMedia;
var hj = isFinite(fj) && isFinite(gj) ? Wi.contorno.map(function (Dj) { var Ej = Math.abs(dj - cj) > 1e-9 ? (Dj.x * bj.x + Dj.z * bj.z - cj) / (dj - cj) : 0; Ej = Math.max(0, Math.min(1, Ej)); return { x: Dj.x, y: ej - (fj + (gj - fj) * Ej), z: Dj.z }; }) : null;
aj = { borda: Wi.contorno.map(function (Dj) { return { x: Dj.x, y: Wi.yBorda, z: Dj.z }; }), agua: Wi.contorno.map(function (Dj) { return { x: Dj.x, y: ej, z: Dj.z }; }), fundo: hj, yAgua: ej };
}
var ij = [], jj = [], kj = null;
Ui.forEach(function (Dj) {
var Ej = []; try { Ej = wa(Pi, Qi, $i, function (Hj) { return Hj.id === Dj.id; }); } catch (Hj) { Ej = []; }
var Fj = null; Ej.forEach(function (Hj) { Hj.forEach(function (Ij) { if (!Fj) Fj = { x0: Ij[0], x1: Ij[0], y0: Ij[1], y1: Ij[1], z0: Ij[2], z1: Ij[2] }; Fj.x0 = Math.min(Fj.x0, Ij[0]); Fj.x1 = Math.max(Fj.x1, Ij[0]); Fj.y0 = Math.min(Fj.y0, Ij[1]); Fj.y1 = Math.max(Fj.y1, Ij[1]); Fj.z0 = Math.min(Fj.z0, Ij[2]); Fj.z1 = Math.max(Fj.z1, Ij[2]); }); });
var Gj = Fj ? { x: (Fj.x0 + Fj.x1) / 2, y: Fj.y1, z: (Fj.z0 + Fj.z1) / 2 } : { x: Dj.x, y: Dj.y, z: Dj.z };
ij.push({ f: Dj, ls: Ej, p: Gj }); jj.push({ f: Dj, p: Gj, yTag: Dj.y });
if (Dj.famId === "hid-pisc-casa-maquinas" && Fj) kj = { x0: Fj.x0 - c.margemCasa, x1: Fj.x1 + c.margemCasa, z0: Fj.z0 - c.margemCasa, z1: Fj.z1 + c.margemCasa, y0: Fj.y0, y1: Fj.y1 };
});
function lj(Dj, Ej) { return !!Ej && Dj.x >= Ej.x0 && Dj.x <= Ej.x1 && Dj.z >= Ej.z0 && Dj.z <= Ej.z1; }
var mj = kj ? jj.filter(function (Dj) { return Dj.f.famId !== "hid-pisc-casa-maquinas" && lj(Dj.p, kj); }).length : 0;
var nj = kj ? Si.filter(function (Dj) { return lj({ x: (Dj.p1.x + Dj.p2.x) / 2, z: (Dj.p1.z + Dj.p2.z) / 2 }, kj); }).length : 0;
var oj = !!kj && (mj >= c.densoFam || nj >= c.densoTubo);
var pj = {}, qj = [];
Ui.forEach(function (Dj) { var Ej = c.fam[Dj.famId]; if (Ej && !pj[Ej[0]]) { pj[Ej[0]] = Ej[1]; qj.push(Ej); } });
var rj = Li.x + 4, sj = Li.w - 8, tj = Ni * 2.2;
var uj = "Cotas em m, referidas à borda da piscina (" + (aj ? "±0,00; N.A. " + _i(aj.yAgua) : "cota do modelo") + "). DN em mm. Só as peças e tubos do modelo estão desenhados." + (oj ? " Detalhe A: casa de máquinas ampliada (sem escala)." : "");
function vj(Dj, Ej) {
var Fj = Ej, Gj = rj;
function Hj(Jj) { if (Dj) Ki.texto(rj, Fj + Ni, Jj, Ni, { peso: 0.2 }); Fj += tj; Gj = rj; }
function Ij(Jj, Kj) { Gj = rj; Jj.forEach(function (Lj) { var Mj = Lj.w; if (Gj + Mj > rj + sj && Gj > rj) { Gj = rj; Fj += tj; } if (Dj) Kj(Lj, Gj, Fj); Gj += Mj + 4; }); Fj += tj; }
Hj("SISTEMAS DA PISCINA");
Ij(Zi.map(function (Jj) { var Kj = c.sigla[Jj] + " - " + c.nome[Jj]; return { s: Jj, tx: Kj, w: b.quadro.icone + 1.5 + L(Kj, Ni) }; }), function (Jj, Kj, Lj) {
fb(Ki, [[Kj, Lj + Ni * 0.1], [Kj + b.quadro.icone, Lj + Ni * 0.1], [Kj + b.quadro.icone, Lj + Ni * 0.8], [Kj, Lj + Ni * 0.8]], c.cor[Jj.s], "#000", b.contornoTubo, c.camada[Jj.s]);
Ki.texto(Kj + b.quadro.icone + 1.5, Lj + Ni, Jj.tx, Ni, {});
});
if (qj.length) {
Hj("PEÇAS (sigla e cota ao lado de cada peça no desenho)");
Ij(qj.map(function (Jj) { var Kj = Jj[0] + " - " + Jj[1]; return { tx: Kj, w: L(Kj, Ni) }; }), function (Jj, Kj, Lj) { Ki.texto(Kj, Lj + Ni, Jj.tx, Ni, {}); });
}
Ri.quebrar(uj, Ni, sj).forEach(function (Jj) { if (Dj) Ki.texto(rj, Fj + Ni, Jj, Ni, {}); Fj += Ni * b.notaLinha; });
return Fj - Ej;
}
var wj = vj(false, 0) + c.folgaLeg, xj = b.titulo;
W(Ki, Li.x + 4, Li.y + 2, Ji.titulo, "SEM ESCALA - isométrico " + c.ang + "°; cotas em m referidas à borda da piscina");
var yj = null, zj = { x: Li.x, y: Li.y, w: Li.w, h: Li.h };
if (oj) {
var Aj = Li.w * c.painelW, Bj = (Li.h - xj - wj) * c.painelH;
yj = { x: Li.x + Li.w - Aj - 4, y: Li.y + xj + 2, w: Aj, h: Bj };
zj = { x: Li.x, y: Li.y, w: Li.w - Aj - 8, h: Li.h };
}
function Cj(Dj, Ej, Fj, Gj) {
Gj = Gj || {};
var Hj = [], Ij = [], Jj = [], Kj = [], Lj = [];
function Mj(rk) { Jj.push({ tipo: "obst", x: 0, y: 0, r: 0, camada: "HID-SIMBOLO", box: rk, id: "obst" + Jj.length, desenhado: true }); }
var Nj = [], Oj = [], Pj, Qj, Rj, Sj = !!Gj.tanque;
if (Ej === "dentro") {
Si.forEach(function (rk) { var sk = Qf(rk, Fj); if (sk) { Nj.push(sk); Oj.push(sk); } });
Pj = Ti.filter(function (rk) { return lj(rk, Fj); });
Qj = jj.filter(function (rk) { return lj(rk.p, Fj); }); Rj = ij.filter(function (rk) { return lj(rk.p, Fj); });
} else {
Nj = Si.slice(); Oj = Ej === "fora" ? Si.filter(function (rk) { return !lj({ x: (rk.p1.x + rk.p2.x) / 2, z: (rk.p1.z + rk.p2.z) / 2 }, Fj); }) : Si.slice();
Pj = Ti; Qj = Ej === "fora" ? jj.filter(function (rk) { return !lj(rk.p, Fj); }) : jj; Rj = ij;
}
var Tj = [], Uj = [];
function Vj(rk) { var sk = Nf(rk); Tj.push(sk.u); Uj.push(sk.v); }
if (Sj && aj) { aj.borda.forEach(Vj); aj.agua.forEach(Vj); D(aj.fundo).forEach(Vj); }
Nj.forEach(function (rk) { Vj(rk.p1); Vj(rk.p2); }); Pj.forEach(Vj);
Rj.forEach(function (rk) { rk.ls.forEach(function (sk) { Vj({ x: sk[0][0], y: sk[0][1], z: sk[0][2] }); Vj({ x: sk[1][0], y: sk[1][1], z: sk[1][2] }); }); });
Qj.forEach(function (rk) { Vj(rk.p); });
if (Ej === "fora" && Fj) [Fj.y0, Fj.y1].forEach(function (rk) { [[Fj.x0, Fj.z0], [Fj.x1, Fj.z0], [Fj.x1, Fj.z1], [Fj.x0, Fj.z1]].forEach(function (sk) { Vj({ x: sk[0], y: rk, z: sk[1] }); }); });
if (!Tj.length) return;
var Wj = Math.min.apply(null, Tj), Xj = Math.max.apply(null, Tj), Yj = Math.min.apply(null, Uj), Zj = Math.max.apply(null, Uj);
var _j = Gj.mgX != null ? Gj.mgX : c.margemX, $j = Gj.mgY != null ? Gj.mgY : c.margem, ak = Gj.semTitulo ? 0 : xj, bk = Gj.semLegenda ? 0 : wj;
var ck = Math.min((Dj.w - 2 * _j) / Math.max(Xj - Wj, 1e-6), (Dj.h - ak - bk - 2 * $j) / Math.max(Zj - Yj, 1e-6), Gj.kMax || c.kMax);
var dk = Dj.x + (Dj.w - (Xj - Wj) * ck) / 2 - Wj * ck, ek = Dj.y + ak + $j + (Dj.h - ak - bk - 2 * $j - (Zj - Yj) * ck) / 2 - Yj * ck;
function fk(rk) { var sk = Nf(rk); return [sk.u * ck + dk, sk.v * ck + ek]; }
function gk(rk, sk, tk, uk, vk) { Ki.add('<polygon points="' + rk.map(function (wk) { var xk = fk(wk); return G(xk[0]) + "," + G(xk[1]); }).join(" ") + '" fill="' + sk + '"' + (tk != null ? ' fill-opacity="' + tk + '"' : "") + ' stroke="' + (vk || b.arq.contorno) + '" stroke-width="' + G(b.arq.mm) + '" data-cam="' + uk + '"/>'); }
if (Sj && aj) {
if (aj.fundo) { gk(aj.fundo, "none", null, "HID-PSC-FUNDO", c.corFundo); aj.borda.forEach(function (rk, sk) { var tk = fk(rk), uk = fk(aj.fundo[sk]); Ki.linha(tk[0], tk[1], uk[0], uk[1], "HID-PSC-FUNDO"); }); }
gk(aj.agua, c.corAgua, c.alfaAgua, "HID-PSC-NA", c.corAgua);
gk(aj.borda, "none", null, "HID-CONTEXTO", b.arq.contorno);
}
Rj.forEach(function (rk) { rk.ls.forEach(function (sk) { var tk = fk({ x: sk[0][0], y: sk[0][1], z: sk[0][2] }), uk = fk({ x: sk[1][0], y: sk[1][1], z: sk[1][2] }); Ki.linha(tk[0], tk[1], uk[0], uk[1], "HID-LOUCA"); }); });
var hk = [];
Nj.forEach(function (rk) { hk.push({ tipo: "tubo", t: rk, d: (rk.p1.x + rk.p2.x + rk.p1.y + rk.p2.y + rk.p1.z + rk.p2.z) / 2 }); });
Pj.forEach(function (rk) { hk.push({ tipo: "cx", k: rk, d: rk.x + rk.y + rk.z + c.rConexao * 0.1 }); });
hk.sort(function (rk, sk) { return rk.d - sk.d; });
var ik = {};
hk.forEach(function (rk) {
if (rk.tipo === "cx") {
var sk = fk(rk.k), tk = Math.max((rk.k.dn || 0) / 1000 * c.rConexao * ck, b.perspMin);
Ki.add('<circle cx="' + G(sk[0]) + '" cy="' + G(sk[1]) + '" r="' + G(tk) + '" fill="#ffffff" stroke="#000" stroke-width="' + G(b.contornoTubo * 2) + '" data-cam="HID-CONEXAO"/>');
Mj([sk[0] - tk * c.caixaConexao, sk[1] - tk * c.caixaConexao, sk[0] + tk * c.caixaConexao, sk[1] + tk * c.caixaConexao]); return;
}
var uk = rk.t, vk = fk(uk.p1), wk = fk(uk.p2), xk = wk[0] - vk[0], yk = wk[1] - vk[1], zk = Math.sqrt(xk * xk + yk * yk); if (zk < 1e-6) return;
var Ak = isFinite(+uk.diametro) && +uk.diametro > 0 ? +uk.diametro : (+uk.dn || 0) / 1000, Bk = Math.max(Ak * ck, b.perspMin) / 2, Ck = -yk / zk * Bk, Dk = xk / zk * Bk;
var Ek = [[vk[0] + Ck, vk[1] + Dk], [wk[0] + Ck, wk[1] + Dk], [wk[0] - Ck, wk[1] - Dk], [vk[0] - Ck, vk[1] - Dk]];
fb(Ki, Ek, c.cor[uk.sistema] || "#000", "#000", b.contornoTubo, c.camada[uk.sistema] || "HID-SIMBOLO");
for (var Fk = 0; Fk < 4; Fk++) { var Gk = Ek[Fk], Hk = Ek[(Fk + 1) % 4]; Hj.push([Gk[0], Gk[1], Hk[0], Hk[1]]); Ji.chk.tubos.push([Gk[0], Gk[1], Hk[0], Hk[1]]); }
ik[uk.id] = { A: vk, Bp: wk, Ls: zk };
});
var jk = Of(Oj);
Oj.forEach(function (rk) {
var sk = ik[rk.id]; if (!sk || !jk[rk.id]) return;
Lj.push({ s: c.sigla[rk.sistema] + " " + (rk.dn != null ? "ø" + rk.dn : "DN a confirmar"), h: Ni, tipo: "dn", camada: "HID-TEXTO", trecho: rk.id + (Ej === "dentro" ? "-det" : ""), anchors: Mi.ancoras.map(function (tk) { return [sk.A[0] + (sk.Bp[0] - sk.A[0]) * tk, sk.A[1] + (sk.Bp[1] - sk.A[1]) * tk]; }), prio: 3, comprimento: sk.Ls, chamadaMin: b.chamadaPlanta, d0: b.perspD0 });
});
var kk = !(Ji.cfg && Ji.cfg.chamadaProduto === false), lk = [];
Qj.forEach(function (rk) {
var sk = rk.f, tk = c.fam[sk.famId]; if (!tk) return;
var uk = fk(rk.p), vk = tk[0] + "  " + _i(rk.yTag), wk = Pf(sk), xk = kk && (wk || !/^hid-pisc-registro$/.test(sk.famId)) ? tk[1] + (wk ? " - " + wk : "") : "", yk = null;
lk.forEach(function (zk) { if (!yk && zk.tag === vk && zk.nome === xk && Math.hypot(zk.p[0] - uk[0], zk.p[1] - uk[1]) <= c.agrupaMm) yk = zk; });
if (yk) { yk.n++; yk.pts.push(uk); yk.ids.push(sk.id); } else lk.push({ tag: vk, nome: xk, p: uk, pts: [uk], n: 1, ids: [sk.id] });
});
lk.forEach(function (rk) {
var sk = rk.pts.reduce(function (uk, vk) { return [uk[0] + vk[0] / rk.pts.length, uk[1] + vk[1] / rk.pts.length]; }, [0, 0]), tk = rk.n > 1 ? rk.n + "× " : "";
Jj.push({ tipo: "ponto", x: sk[0], y: sk[1], r: Mi.rPonto, camada: "HID-SIMBOLO", box: [sk[0] - Mi.rPonto, sk[1] - Mi.rPonto, sk[0] + Mi.rPonto, sk[1] + Mi.rPonto], id: rk.ids[0] + (Ej === "dentro" ? "-det" : "") });
Lj.push({ s: tk + rk.tag, h: Ni, tipo: "aparelho", camada: "HID-TEXTO", trecho: rk.ids[0] + (Ej === "dentro" ? "-det" : ""), anchors: rk.pts, prio: 0, chamadaMin: b.chamadaPlanta, d0: b.perspD0 });
if (rk.nome) Lj.push({ s: tk + rk.nome, h: Ni, tipo: "registro", camada: "HID-TEXTO", trecho: rk.ids[0] + "-produto" + (Ej === "dentro" ? "-det" : ""), anchors: rk.pts, prio: 2, chamadaMin: b.chamadaPlanta, d0: b.perspD0 * 1.6 });
});
if (Sj && aj) {
var mk = aj.borda.map(fk).sort(function (rk, sk) { return sk[1] - rk[1]; })[0], nk = aj.agua.map(fk).sort(function (rk, sk) { return rk[1] - sk[1]; })[0];
Lj.push({ s: "BORDA ±0,00", h: Ni, tipo: "nivel", camada: "HID-TEXTO", trecho: "borda", anchors: [mk], prio: 0, d0: b.perspD0 });
Lj.push({ s: "N.A. " + _i(aj.yAgua), h: Ni, tipo: "nivel", camada: "HID-TEXTO", trecho: "na", anchors: [nk], prio: 0, d0: b.perspD0 });
}
if (Ej === "fora" && Fj) {
var ok = Fj.y1, pk = [[Fj.x0, Fj.z0], [Fj.x1, Fj.z0], [Fj.x1, Fj.z1], [Fj.x0, Fj.z1]].map(function (rk) { return { x: rk[0], y: ok, z: rk[1] }; });
gk(pk, "none", null, "HID-PSC-DET", "#000");
var qk = pk.map(fk).sort(function (rk, sk) { return rk[1] - sk[1]; })[0];
Lj.push({ s: "DETALHE A", h: Ni, tipo: "nivel", camada: "HID-TEXTO", trecho: "marca-detalhe", anchors: [qk], prio: 0, d0: b.perspD0 * 2 });
}
if (yj && Ej !== "dentro") Mj([yj.x - 1, yj.y - 1, yj.x + yj.w + 1, yj.y + yj.h + 1]);
g().afastar(Lj, Jj, Ij, Kj, Hj, Ji.avisos);
aa(Ki, { linhas: Ij, simbolos: Jj, textos: Kj }, 0, 0, Ji.chk);
Ji.prims.push({ linhas: Ij, simbolos: Jj, textos: Kj, trechos: Nj.map(function (rk) { return rk.id; }) });
}
Cj(zj, oj ? "fora" : "tudo", kj, { tanque: true });
if (yj) {
Ki.ret(yj.x, yj.y, yj.w, yj.h, "HID-TABELA");
Ki.texto(yj.x + 3, yj.y + Ni * 1.6, "DETALHE A - CASA DE MÁQUINAS (ampliado, sem escala)", Ni, { peso: 0.2 });
Cj({ x: yj.x, y: yj.y + Ni * 2.4, w: yj.w, h: yj.h - Ni * 2.4 }, "dentro", kj, { tanque: false, semTitulo: true, semLegenda: true, mgX: c.painelMg, mgY: c.painelMg, kMax: c.kMaxDet });
}
vj(true, Li.y + Li.h - wj + Oi.nota);
return { escala: "SEM ESCALA" };
}
var Sf = ["agua_fria", "agua_quente", "esgoto", "ventilacao", "pluvial", "industrial", "gas"];
function Tf(Ji, Ki) { return Math.sqrt(Math.pow(Ji.x - Ki.x, 2) + Math.pow(Ji.y - Ki.y, 2) + Math.pow(Ji.z - Ki.z, 2)); }
function Uf(Ji) { var Ki = d("HidFamilias", "./hidfamilias.js"), Li = null; try { Li = Ki ? Ki.porId(Ji) : null; } catch (Mi) { Li = null; } return Li && Li.nome ? E(Li.nome).toLowerCase() : E(Ji).replace(/^hid-/, "").replace(/-/g, " "); }
function Vf(Ji) { return Ji && typeof Ji === "object" ? Ji : {}; }
function Wf(Ji, Ki) {
var Li = [];
D(Vf(Ji.extintores).porPavimento).forEach(function (Mi) { if (Mi.pavimento === Ki) D(Mi.pontos).forEach(function (Ni) { Li.push(Ni); }); });
return Li;
}
function Xf(Ji) {
var Ki = Ji.D, Li = Ji.geo.area, Mi = Vf(Ji.r.sistemas.incendio), Ni = Vf(Mi.hidrantes), Oi = Ji.pv, Pi = g().K, Qi = D(Ji.trs);
var Ri = D(Ni.pontos).filter(function (ij) { return ij.pavimento === Oi.nome; }), Si = Wf(Mi, Oi.nome), Ti = F(Ni.alcance_m, null);
var Ui = [], Vi = [], Wi, Xi = null;
Qi.forEach(function (ij) { Ui.push(ij.p1.x, ij.p2.x); Vi.push(ij.p1.z, ij.p2.z); });
Ri.forEach(function (ij) { Ui.push(ij.x - (Ti || 0), ij.x + (Ti || 0)); Vi.push(ij.z - (Ti || 0), ij.z + (Ti || 0)); });
D(Vf(Mi.chuveiros).pontos).filter(function (ij) { return ij.pavimento === Oi.nome; }).forEach(function (ij) { Ui.push(ij.x); Vi.push(ij.z); });
Si.forEach(function (ij) { Ui.push(ij.x); Vi.push(ij.z); });
if (!Ui.length) return { escala: "INDICADA" };
var Yi = Math.max.apply(null, Ui) - Math.min.apply(null, Ui), Zi = Math.max.apply(null, Vi) - Math.min.apply(null, Vi), _i = Math.min.apply(null, Ui), $i = Math.min.apply(null, Vi);
var aj = Pi.margem * 2 + b.folgaFolha;
for (Wi = 0; Wi < b.escalas.length; Wi++) {
var bj = 1000 / b.escalas[Wi];
if (Yi * bj + aj <= Li.w && Zi * bj + aj + b.titulo <= Li.h) { Xi = b.escalas[Wi]; break; }
}
if (!Xi) { Xi = b.escalas[b.escalas.length - 1]; Ji.avisos.push("Folha " + I(Ji.n) + ": a planta de incêndio não cabe nem na menor escala (1:" + Xi + ") — dividir por pavimento/ala."); }
var cj = 1000 / Xi, dj = Li.x + (Li.w - Yi * cj) / 2 - _i * cj, ej = Li.y + b.titulo + (Li.h - b.titulo - Zi * cj) / 2 - $i * cj;
W(Ki, Li.x + 4, Li.y + 2, Ji.titulo, "ESC 1:" + Xi);
function fj(ij) { return [ij.x * cj + dj, ij.z * cj + ej]; }
Qi.forEach(function (ij) {
var jj = fj(ij.p1), kj = fj(ij.p2), lj = (Ji.ix.incendio || {})[ij.id];
Ki.linha(jj[0], jj[1], kj[0], kj[1], "HID-IN-TUBO", ' data-trecho="' + H(ij.id) + '"');
if (!ij.vertical) Ki.texto((jj[0] + kj[0]) / 2, (jj[1] + kj[1]) / 2 - Pi.hPeq, q(ij, lj, false), Pi.hPeq, { al: "C", attr: ' data-rotulo="dn"' });
});
var gj = D(Vf(Mi.chuveiros).pontos).filter(function (ij) { return ij.pavimento === Oi.nome; });
gj.forEach(function (ij) {
var jj = fj(ij);
Ki.circ(jj[0], jj[1], b.rPrumada / 2, "HID-SIMBOLO");
Ki.texto(jj[0] + b.rPrumada, jj[1] - b.rPrumada / 2, E(ij.id), Pi.hPeq, { al: "E", attr: ' data-rotulo="chuveiro"' });
});
var hj = Vf(Mi.chuveiros);
if (hj.exigido === true) Ki.texto(Li.x + 4, Li.y + Li.h - Pi.hPeq * 2, "CHUVEIROS (NBR 10897:2020): risco " + E(hj.risco || "não verificado") + " - densidade " + (typeof hj.densidade === "number" ? J(hj.densidade, 1) + " mm/min (Fig. 42, lido em gráfico +-0,1)" : "não verificado") + " x área " + (typeof hj.areaOperacao_m2 === "number" ? J(hj.areaOperacao_m2, 0) + " m2" : "não verificado") + " - reserva " + (typeof Vf(Mi.reserva).chuveiros_m3 === "number" ? J(Mi.reserva.chuveiros_m3, 2) + " m3" : "não verificado"), Pi.hPeq, { al: "E", cor: typeof hj.densidade === "number" ? undefined : b.vermelho });
Ri.forEach(function (ij) {
var jj = fj(ij);
if (Ti != null) Ki.circ(jj[0], jj[1], Ti * cj, "HID-IN-COBERTURA");
Ki.circ(jj[0], jj[1], b.rPrumada, "HID-SIMBOLO"); Ki.linha(jj[0] - b.rPrumada, jj[1], jj[0] + b.rPrumada, jj[1], "HID-SIMBOLO"); Ki.linha(jj[0], jj[1] - b.rPrumada, jj[0], jj[1] + b.rPrumada, "HID-SIMBOLO");
Ki.texto(jj[0] + b.rPrumada + 1, jj[1] - b.rPrumada, E(ij.id) + (ij.origem === "proposto" ? " (proposto)" : ""), Pi.hPeq, { al: "E", attr: ' data-rotulo="hidrante"' });
});
Si.forEach(function (ij) {
var jj = fj(ij), kj = b.rPrumada / 2;
Ki.ret(jj[0] - kj, jj[1] - kj, 2 * kj, 2 * kj, "HID-SIMBOLO");
Ki.texto(jj[0] + kj + 1, jj[1] - kj, E(ij.id), Pi.hPeq, { al: "E", attr: ' data-rotulo="extintor"' });
});
if (!Ri.length && !Si.length && !D(Vf(Mi.chuveiros).pontos).length) Ki.texto(Li.x + b.erroX, Li.y + b.vazioY, "Sem hidrantes nem extintores com posição neste pavimento: não verificado (informar os pavimentos com planta).", Pi.hPeq, { cor: b.vermelho });
return { escala: "1:" + Xi };
}
function Yf(Ji, Ki) {
var Li = Vf(Ki.param), Mi = Vf(Vf(Ji.tanque).geometria), Ni = Vf(Ki.dims), Oi = function (Pi) { return typeof Pi === "number" && isFinite(Pi) && Pi > 0; };
if (Ki.forma === "cilindrica" && Oi(Li.Diametro_produto) && Oi(Li.Altura_produto)) return { forma: "cil", d: Li.Diametro_produto, h: Li.Altura_produto, fonte: "produto de catálogo" };
if (Oi(Ni.diametro_m) && Oi(Ni.profundidade_m)) return { forma: "cil", d: Ni.diametro_m, h: Ni.profundidade_m, fonte: "cálculo" };
if (Oi(Ni.comprimento_m) && Oi(Ni.largura_m) && Oi(Ni.profundidade_m)) return { forma: "ret", c: Ni.comprimento_m, l: Ni.largura_m, h: Ni.profundidade_m, fonte: "cálculo" };
if (Ki.id === "tanque" && Oi(Mi.comprimento_m) && Oi(Mi.largura_m) && Oi(Mi.profundidade_m)) return { forma: "ret", c: Mi.comprimento_m, l: Mi.largura_m, h: Mi.profundidade_m, fonte: "cálculo (tanque moldado)" };
return null;
}
function Zf(Ji) {
var Ki = Ji.D, Li = Ji.geo.area, Mi = Vf(Ji.r.sistemas.tratamento), Ni = g().K, Oi = Ki.E.T, Pi = [], Qi = [], Ri;
D(Mi.unidades).forEach(function (cj) { var dj = Yf(Mi, cj); if (dj) { dj.u = cj; Pi.push(dj); } else Qi.push(cj); });
W(Ki, Li.x + 4, Li.y + 2, Ji.titulo, "COTAS EM cm");
if (!Pi.length) { Ki.texto(Li.x + b.erroX, Li.y + b.vazioY, "Nenhuma unidade do tratamento com dimensões calculadas: não verificado (ver pendências do memorial).", Ni.hPeq, { cor: b.vermelho }); return { escala: "INDICADA" }; }
function Si(cj) { return cj.forma === "cil" ? cj.d : cj.c; }
function Ti(cj) { return cj.forma === "cil" ? cj.d : cj.l; }
var Ui = 0, Vi = 0, Wi = 0, Xi = null;
Pi.forEach(function (cj) { Ui += Si(cj); Vi = Math.max(Vi, Ti(cj)); Wi = Math.max(Wi, cj.h); });
for (Ri = 0; Ri < b.escalas.length; Ri++) {
var Yi = 1000 / b.escalas[Ri];
if (Ui * Yi + b.gapUn * (Pi.length + 1) <= Li.w - b.folgaFolha && (Vi + Wi) * Yi + b.gapUn * 3 + b.titulo <= Li.h) { Xi = b.escalas[Ri]; break; }
}
if (!Xi) { Xi = b.escalas[b.escalas.length - 1]; Ji.avisos.push("Folha " + I(Ji.n) + ": as unidades do tratamento não cabem nem na menor escala (1:" + Xi + ") — dividir por linha."); }
var Zi = 1000 / Xi, _i = Li.x + b.gapUn, $i = Li.y + b.titulo + b.gapUn * 1.2, aj = $i + Vi * Zi + b.gapUn * 1.6;
function bj(cj) { return J(cj, 2); }
Pi.forEach(function (cj) {
var dj = Si(cj) * Zi, ej = Ti(cj) * Zi, fj = cj.h * Zi, gj = cj.u, hj = _i + dj / 2;
Ki.texto(hj, $i - b.gapUn * 0.7, E(gj.id).toUpperCase() + " - " + E(gj.nome), Ni.hPeq, { al: "C", attr: ' data-rotulo="tanque"' });
if (cj.forma === "cil") { Ki.circ(hj, $i + ej / 2, dj / 2, "HID-SIMBOLO"); Ki.cota(_i, $i + ej, _i + dj, $i + ej, b.offCota, "Ø " + bj(cj.d), {}); }
else { Ki.ret(_i, $i, dj, ej, "HID-SIMBOLO"); Ki.cota(_i, $i + ej, _i + dj, $i + ej, b.offCota, bj(cj.c), {}); Ki.cota(_i + dj, $i, _i + dj, $i + ej, b.offCota, bj(cj.l), {}); }
Ki.ret(_i, aj, dj, fj, "HID-SIMBOLO");
Ki.linha(_i - b.gapUn / 4, aj, _i + dj + b.gapUn / 4, aj, "HID-EIXO");
Ki.cota(_i + dj, aj, _i + dj, aj + fj, b.offCota, "H " + bj(cj.h), {});
Ki.texto(hj, aj + fj + b.offCota * 2.4, "PLANTA E CORTE - " + cj.fonte, Ni.hPeq, { al: "C", attr: ' data-rotulo="fonte"' });
_i += dj + b.gapUn;
});
Qi.forEach(function (cj, dj) { Ki.texto(Li.x + b.gapUn, Li.y + Li.h - b.gapUn * 0.8 - dj * Ni.hPeq * 1.6, "Não verificado: " + E(cj.nome) + " sem dimensões calculadas", Ni.hPeq, { al: "E", cor: b.vermelho }); });
return { escala: "1:" + Xi };
}
function _f(Ji) {
var Ki = Ji.D, Li = Ji.geo.area, Mi = Ji.iso;
var Ni = Li.x + (Li.w - Mi.w) / 2, Oi = Li.y + b.titulo + (Li.h - b.titulo - Mi.h) / 2;
W(Ki, Li.x + 4, Li.y + 2, Mi.titulo, Mi.geral ? b.geralIso.sub : "SEM ESCALA - cotas e alturas em m");
var Pi = Math.max(Li.x, Ni), Qi = Math.max(Li.y + b.titulo, Oi);
var Ri = Mi.geral ? dh(Ji, Mi, Pi, Qi, [Li.x + 1, Li.y + b.titulo + 1, Li.x + Li.w - 1, Li.y + Li.h - 1]) : null;
aa(Ki, Ri || Mi, Pi, Qi, Ji.chk);
Ji.prims.push(Ri || Mi);
(Mi.avisos || []).forEach(function (Si) { Ji.avisos.push("Folha " + I(Ji.n) + ": " + Si); });
return { escala: "SEM ESCALA" };
}
function $f(Ji, Ki, Li) {
var Mi = g().K, Ni = {}, Oi = {}, Pi = false, Qi = d("HidPrumadas", "./hidprumadas.js"), Ri = [], Si = [];
function Ti(Wi) { var Xi = /(\d+)(?!.*\d)/.exec(Wi); return Xi ? +Xi[1] : 0; }
function Ui(Wi, Xi) { return Ti(Wi) - Ti(Xi) || (Wi < Xi ? -1 : 1); }
D(Ji && Ji.trechos).forEach(function (Wi) {
if (Wi.sistema === "agua_fria" && Wi.vertical) {
if (Qi && Qi.parteDaCaixa && Qi.parteDaCaixa(Wi) === "alimentacao") { Ri.push(Wi); return; }
var Xi = Li && Li[Wi.id]; if (!Xi) return; if (Xi.coluna) Pi = true;
(Ni[Xi.nome] = Ni[Xi.nome] || { nome: Xi.nome, sis: "agua_fria", x: Xi.x, z: Xi.z, real: !!Xi.coluna, trechos: [] }).trechos.push(Wi);
} else if (Wi.sistema === "esgoto") { var Yi = Ki && Ki.tq && Ki.tq[Wi.id]; if (Yi) (Oi[Yi] = Oi[Yi] || { nome: Yi, sis: "esgoto", trechos: [] }).trechos.push(Wi); }
});
var Vi = Object.keys(Ni).sort(Ui).map(function (Wi) { return Ni[Wi]; }).filter(function (Wi) { return !Pi || Wi.real; });
if (Ri.length && Vi.length) Si.push({ nome: "ALIMENTAÇÃO", sis: "alimentacao", trechos: Ri });
Si = Si.concat(Vi);
Object.keys(Oi).sort(Ui).forEach(function (Wi) {
var Xi = Oi[Wi], Yi = Xi.trechos[0]; Xi.x = Yi.p1.x; Xi.z = Yi.p1.z;
D(Ji.trechos).forEach(function (Zi) { if (Zi.sistema === "ventilacao" && Zi.vertical && Math.abs(Zi.p1.x - Xi.x) < Mi.tolNo_m && Math.abs(Zi.p1.z - Xi.z) < Mi.tolNo_m) Xi.trechos.push(Zi); });
Si.push(Xi);
});
return { todas: Si };
}
function ag(Ji, Ki, Li) {
var Mi = d("HidPrumadas", "./hidprumadas.js"), Ni = g().K, Oi = D(Ji.trechos).filter(function (Si) { return Si.sistema === "agua_fria"; }), Pi = {};
function Qi(Si) { return Mi && Mi.parteDaCaixa ? Mi.parteDaCaixa(Si) : ""; }
var Ri = Oi.filter(function (Si) { return Qi(Si) === "barrilete"; });
if (!Ri.length) Ri = Oi.filter(function (Si) { return Qi(Si) === "saida" || Qi(Si) === "tomada"; });
if (!Ri.length) Ri = Oi.filter(function (Si) { return !Si.vertical && !(Mi && Mi.AUX_CAIXA && Mi.AUX_CAIXA[Qi(Si)]) && Math.min(Si.p1.y, Si.p2.y) >= Li - Ni.tolPiso_m; });
Ri.forEach(function (Si) { var Ti = (Ki.agua_fria || {})[Si.id], Ui = Ti && Ti.dn != null ? Ti.dn : Si.dn; if (Ui != null) Pi[Ui] = 1; });
return Object.keys(Pi).map(Number).sort(function (Si, Ti) { return Ti - Si; });
}
function bg(Ji) {
var Ki = Ji.D, Li = Ji.geo.area, Mi = g().K, Ni = Ji.rede, Oi = Ji.ix, Pi = [], Qi = $f(Ni, Oi, Ji.colunas).todas;
if (Ji.colunasDe) Qi = Qi.slice(Ji.colunasDe[0], Ji.colunasDe[1]);
if (!Qi.length) return null;
var Ri = Qi.some(function (Qj) { return Qj.sis === "agua_fria"; });
Qi.forEach(function (Qj) { Qj.trechos.forEach(function (Rj) { if (Qj.sis === "alimentacao") Pi.push(Math.min(Rj.p1.y, Rj.p2.y)); else Pi.push(Rj.p1.y, Rj.p2.y); }); });
Ji.pavs.forEach(function (Qj) { Pi.push(Qj.cota); });
var Si = Ri ? Dc(Ji.modelo) : [], Ti = Si.length ? Math.min(Li.h * b.bandaRes, b.bandaResMax) : 0;
var Ui = "SEM ESCALA - níveis em m" + (D(Ji.tubosQueda).length ? " - UHC: unidades Hunter de contribuição acumuladas (NBR 8160, Tabelas 3 e 4)" : ""), Vi = Ji.tituloEsq ? V(Ki, Ui, Li.w - 4) : 0;
var Wi = Ki.E.T.nota;
var Xi = (D(Ji.tubosQueda).length ? Wi * 3 : 0) + Vi;
var Yi = Math.min.apply(null, Pi), Zi = Math.max.apply(null, Pi), _i = Li.h - b.titulo - 3 * Mi.margem - Ti - Xi, $i = Math.min(_i / Math.max(Zi - Yi, 1e-6), Math.max.apply(null, Mi.fatores));
var aj = Math.max(b.espacoColunaMin, Math.min(b.espacoColuna, (Li.w - Mi.margem * 6) / Math.max(Qi.length, 1)));
var bj = Qi.length * aj, cj = Li.x + Math.max(Mi.margem * 3, (Li.w - bj) / 2) , dj = Li.y + b.titulo + Mi.margem + Ti + Xi;
function ej(Qj) { return dj + (Zi - Qj) * $i; }
Ki._escMaxW = Ji.tituloEsq ? Li.w - 4 : 0;
W(Ki, Li.x + 4, Li.y + 2, Ji.tituloEsq || ("ESQUEMA VERTICAL - " + (Si.length ? "RESERVAÇÃO, BARRILETE, " : "") + "ÁGUA FRIA E ESGOTO"), Ui);
Ki._escMaxW = 0;
var fj = [], gj = { linhas: [], simbolos: [], textos: [], trechos: [], trechosRotulados: fj }, hj = [], ij = [], jj = gj.linhas, kj = gj.simbolos, lj = gj.textos;
Ji.pavs.forEach(function (Qj) {
jj.push({ x1: cj - Mi.margem * 2, y1: ej(Qj.cota), x2: cj + bj, y2: ej(Qj.cota), camada: "HID-EIXO", tipo: "nivel", trecho: "nivel" });
hj.push({ s: Qj.nome + "  " + (Qj.cota > 0 ? "+" : "") + J(Qj.cota, 2), h: Wi, tipo: "nivel", camada: "HID-TEXTO", trecho: "nivel", anchors: [[cj - Mi.margem * 2, ej(Qj.cota)]], prio: 0, d0: Mi.d0 });
ij.push([cj - Mi.margem * 2, ej(Qj.cota), cj + bj, ej(Qj.cota)]);
});
var mj = {}; Qi.forEach(function (Qj, Rj) { mj[Qj.nome] = cj + aj * Rj + aj / 2; });
var nj = {}; Qi.forEach(function (Qj) { if (Qj.sis !== "alimentacao") nj[Qj.nome] = Math.max.apply(null, Qj.trechos.map(function (Rj) { return Math.max(Rj.p1.y, Rj.p2.y); })); });
var oj = {};
function pj(Qj) {
var Rj = null, Sj = Mi.tolNo_m * 20;
Qi.forEach(function (Tj) { if (Tj.sis !== "agua_fria" || Tj.x == null) return; var Uj = Math.sqrt((Tj.x - Qj.centro.x) * (Tj.x - Qj.centro.x) + (Tj.z - Qj.centro.z) * (Tj.z - Qj.centro.z)); if (Uj < Sj) { Sj = Uj; Rj = Tj; } });
return Rj;
}
D(Ni.acessorios).forEach(function (Qj) {
if (!Qj.centro || !/^registro|^valvula/.test(E(Qj.acessorio))) return;
var Rj = pj(Qj); if (!Rj) return;
var Sj = nj[Rj.nome], Tj = Math.min.apply(null, Rj.trechos.map(function (Yj) { return Math.min(Yj.p1.y, Yj.p2.y); }));
if (Qj.centro.y > Sj + Mi.tolPiso_m || Qj.centro.y < Tj - Mi.tolPiso_m) return;
var Uj = mj[Rj.nome], Vj = ej(Qj.centro.y), Wj = Mi.regC / 2, Xj = ({ registro_gaveta: "RG", registro_esfera: "RE", registro_pressao: "RP", valvula_retencao: "VR" })[Qj.acessorio] || "RG";
jj.push({ x1: Uj - Wj, y1: Vj - Wj, x2: Uj + Wj, y2: Vj + Wj, camada: "HID-SIMBOLO", tipo: "registro", trecho: Qj.id }); jj.push({ x1: Uj - Wj, y1: Vj + Wj, x2: Uj + Wj, y2: Vj - Wj, camada: "HID-SIMBOLO", tipo: "registro", trecho: Qj.id });
kj.push({ tipo: "registro", x: Uj, y: Vj, r: Wj, camada: "HID-SIMBOLO", box: [Uj - Wj, Vj - Wj, Uj + Wj, Vj + Wj], id: Qj.id, desenhado: true });
hj.push({ s: Xj + "  " + (dg(Qj.centro.y, Ji.pavs) >= 0 ? "+" : "") + J(dg(Qj.centro.y, Ji.pavs), 2), h: Wi, tipo: "registro", camada: "HID-TEXTO", trecho: Qj.id, anchors: [[Uj, Vj]], prio: 1 });
oj[Qj.id] = 1;
});
if (Si.length) {
var qj = dj - Mi.margem * 1.5, rj = Li.y + b.titulo + Mi.margem, sj = Ti - Mi.margem * 3.5, tj = Math.min(b.larguraCaixaEsq, (bj - Mi.margem * 2) / Math.max(Si.length, 1) * 0.8);
var uj = Qi.filter(function (Qj) { return Qj.sis === "agua_fria"; }), vj = mj[uj[0].nome], wj = mj[uj[uj.length - 1].nome], xj = Mi.regC / 2, yj = Qi[0].sis === "alimentacao" ? Qi[0] : null;
var zj = cj + (yj ? aj * 0.75 : 0) + tj / 2, Aj = cj + bj - tj / 2, Bj = Math.max(wj - vj, (Si.length - 1) * (tj + Mi.margem) * Si.length / Math.max(Si.length - 1, 1));
var Cj = Si.map(function (Qj, Rj) { return Si.length === 1 ? Math.max(zj, Math.min(Aj, (vj + wj) / 2)) : Math.max(zj, Math.min(Aj - Bj + Bj / Si.length, vj)) + Bj * Rj / Si.length; });
var Dj = Math.min(vj, Cj[0]), Ej = Math.max(wj, Cj[Cj.length - 1]);
jj.push({ x1: Dj, y1: qj, x2: Ej, y2: qj, camada: "HID-AF-TUBO", tipo: "tubo", trecho: "esq-barrilete" }); ij.push([Dj, qj, Ej, qj]);
var Fj = ag(Ni, Oi, Math.max.apply(null, uj.map(function (Qj) { return nj[Qj.nome]; })));
hj.push({ s: "BARRILETE" + (Fj.length ? "  DN " + Fj.join(" / ") : "  (DN na planta)"), h: Wi, tipo: "dn", camada: "HID-TEXTO", trecho: "esq-barrilete", anchors: [[Dj + (Ej - Dj) * 0.5, qj]], prio: 3, comprimento: Ej - Dj });
Si.forEach(function (Qj, Rj) {
var Sj = Cj[Rj], Tj = Sj - tj / 2, Uj = rj + sj;
Ki.ret(Tj, rj, tj, sj, "HID-SIMBOLO");
Ki.linha(Tj + 1, rj + sj * 0.18, Tj + tj - 1, rj + sj * 0.18, "HID-EIXO");
kj.push({ tipo: "obst", x: Sj, y: rj + sj / 2, r: 0, camada: "HID-SIMBOLO", box: [Tj, rj, Tj + tj, Uj], id: "esq-" + Qj.id, desenhado: true });
var Vj = [Qj.nome, Qj.volume != null ? J(Qj.volume, 0) + " L" : "volume a confirmar", Qj.diametro != null ? "ø " + J(Qj.diametro, 2) + " m" : ""].filter(Boolean).join("  ");
hj.push({ s: Vj, h: Mi.h, tipo: "coluna", camada: "HID-TEXTO", trecho: "esq-" + Qj.id, anchors: [[Sj, rj - Mi.margem * 0.4]], prio: 2, d0: 0.2 });
hj.push({ s: "Base +" + J(Qj.y, 2), h: Wi, tipo: "nivel", camada: "HID-TEXTO", trecho: "esq-" + Qj.id, anchors: [[Tj + tj, Uj]], prio: 0, d0: Mi.d0 });
jj.push({ x1: Sj, y1: Uj, x2: Sj, y2: qj, camada: "HID-AF-TUBO", tipo: "tubo", trecho: "esq-saida-" + Qj.id }); ij.push([Sj, Uj, Sj, qj]);
var Wj = Uj + (qj - Uj) * 0.45;
jj.push({ x1: Sj - xj, y1: Wj - xj, x2: Sj + xj, y2: Wj + xj, camada: "HID-SIMBOLO", tipo: "registro", trecho: "esq-rg-" + Qj.id }); jj.push({ x1: Sj - xj, y1: Wj + xj, x2: Sj + xj, y2: Wj - xj, camada: "HID-SIMBOLO", tipo: "registro", trecho: "esq-rg-" + Qj.id });
kj.push({ tipo: "registro", x: Sj, y: Wj, r: xj, camada: "HID-SIMBOLO", box: [Sj - xj, Wj - xj, Sj + xj, Wj + xj], id: "esq-rg-" + Qj.id, desenhado: true });
hj.push({ s: "RG saída", h: Wi, tipo: "registro", camada: "HID-TEXTO", trecho: "esq-rg-" + Qj.id, anchors: [[Sj, Wj]], prio: 1 });
kj.push({ tipo: "te", x: Sj, y: qj, r: Mi.rTe, camada: "HID-SIMBOLO", box: [Sj - Mi.rTe, qj - Mi.rTe, Sj + Mi.rTe, qj + Mi.rTe], id: "esq-te-" + Qj.id });
});
if (yj) {
var Gj = mj[yj.nome], Hj = yj.trechos.slice().sort(function (Qj, Rj) { return Tf(Rj.p1, Rj.p2) - Tf(Qj.p1, Qj.p2); })[0], Ij = (Oi.agua_fria || {})[Hj.id], Jj = Ij && Ij.dn != null ? Ij.dn : Hj.dn, Kj = {};
var Lj = ej(Math.min.apply(null, yj.trechos.map(function (Qj) { return Math.min(Qj.p1.y, Qj.p2.y); }))); yj.trechos.forEach(function (Qj) { Kj[E(Qj.bar)] = 1; gj.trechos.push(Qj.id); });
var Mj = Math.min(Si.length, Object.keys(Kj).length), Nj = Mj > 1 ? rj - Mi.margem * 0.5 : rj + sj * 0.1, Oj = Mj > 1 ? Cj[Mj - 1] : Cj[0] - tj / 2;
[[Gj, Lj, Gj, Nj], [Gj, Nj, Oj, Nj]].concat(Mj > 1 ? Cj.slice(0, Mj).map(function (Qj) { return [Qj, Nj, Qj, rj]; }) : []).forEach(function (Qj) { jj.push({ x1: Qj[0], y1: Qj[1], x2: Qj[2], y2: Qj[3], camada: "HID-AF-TUBO", tipo: "tubo", trecho: Hj.id }); ij.push(Qj); });
hj.push({ s: "ALIMENTAÇÃO" + (Jj != null ? "  DN " + Jj : ""), h: Wi, tipo: "dn", camada: "HID-TEXTO", trecho: Hj.id, anchors: Mi.ancoras.map(function (Qj) { return [Gj, Lj + (Nj - Lj) * Qj]; }), prio: 3, comprimento: Math.abs(Lj - Nj) }); fj.push(Hj.id);
}
if (Si.length > 1) {
var Pj = rj + sj - Mi.margem * 0.6;
jj.push({ x1: Cj[0] + tj / 2, y1: Pj, x2: Cj[Cj.length - 1] - tj / 2, y2: Pj, camada: "HID-AF-TUBO", tipo: "tubo", trecho: "esq-interligacao" }); ij.push([Cj[0] + tj / 2, Pj, Cj[Cj.length - 1] - tj / 2, Pj]);
hj.push({ s: "INTERLIGAÇÃO DAS CAIXAS", h: Wi, tipo: "dn", camada: "HID-TEXTO", trecho: "esq-interligacao", anchors: [[(Cj[0] + Cj[Cj.length - 1]) / 2, Pj]], prio: 3, comprimento: Math.abs(Cj[Cj.length - 1] - Cj[0]) - tj });
}
Qi.forEach(function (Qj) {
if (Qj.sis !== "agua_fria") return;
var Rj = mj[Qj.nome], Sj = ej(nj[Qj.nome]);
if (Sj - qj < Mi.margem * 0.5) return;
jj.push({ x1: Rj, y1: qj, x2: Rj, y2: Sj, camada: "HID-AF-TUBO", tipo: "tubo", trecho: "esq-der-" + Qj.nome }); ij.push([Rj, qj, Rj, Sj]);
kj.push({ tipo: "te", x: Rj, y: qj, r: Mi.rTe, camada: "HID-SIMBOLO", box: [Rj - Mi.rTe, qj - Mi.rTe, Rj + Mi.rTe, qj + Mi.rTe], id: "esq-tec-" + Qj.nome });
});
}
Qi.forEach(function (Qj, Rj) {
if (Qj.sis === "alimentacao") return;
var Sj = cj + aj * Rj + aj / 2, Tj = N[Qj.sis] || "AF";
function Uj(Yj) { var Zj = (Oi[Yj.sistema] || {})[Yj.id]; return Zj && Zj.dn != null ? Zj.dn : Yj.dn; }
g().corridas(Qj.trechos, function (Yj) { return [Yj.sistema, Uj(Yj), cg((Yj.p1.y + Yj.p2.y) / 2, Ji.pavs)].join("|"); }).forEach(function (Yj) {
var Zj = Yj.trechos, _j = Math.min.apply(null, Zj.map(function (ck) { return Math.min(ck.p1.y, ck.p2.y); })), $j = Math.max.apply(null, Zj.map(function (ck) { return Math.max(ck.p1.y, ck.p2.y); })), ak = ej($j), bk = ej(_j);
hj.push({ s: q(Yj.maior, (Oi[Yj.maior.sistema] || {})[Yj.maior.id], true), h: Wi, tipo: "dn", camada: "HID-TEXTO", trecho: Yj.maior.id, anchors: Mi.ancoras.map(function (ck) { return [Sj, ak + (bk - ak) * ck]; }), prio: 3, comprimento: Math.abs(bk - ak) }); fj.push(Yj.maior.id);
});
Qj.trechos.forEach(function (Yj) {
var Zj = "HID-" + ((g().SIGLA_SISTEMA[Yj.sistema]) || Tj) + "-TUBO", _j = ej(Yj.p1.y), $j = ej(Yj.p2.y);
jj.push({ x1: Sj, y1: _j, x2: Sj, y2: $j, camada: Zj, tipo: "tubo", trecho: Yj.id }); ij.push([Sj, _j, Sj, $j]); gj.trechos.push(Yj.id);
});
hj.push({ s: Qj.nome, h: Mi.h, tipo: Qj.sis === "esgoto" ? "tq" : "coluna", camada: "HID-TEXTO", trecho: Qj.trechos[0].id, anchors: [[Sj, ej(Math.max.apply(null, Qj.trechos.map(function (Yj) { return Math.max(Yj.p1.y, Yj.p2.y); }))) - Mi.margem / 2]], prio: 2, balao: true, d0: 0.2 });
if (Qj.sis === "esgoto" && i()) {
var Vj = null; D(Ji.tubosQueda).forEach(function (Yj) { if (!Vj && Yj.trechos.some(function (Zj) { return Qj.trechos.some(function (_j) { return _j.id === Zj.id; }); })) Vj = Yj; });
if (Vj) hj.push({ s: i().textoTQ(Vj), h: Wi, tipo: "uhc", camada: "HID-TEXTO", trecho: Qj.trechos[0].id + "-uhc", anchors: [[Sj, ej(Math.max.apply(null, Qj.trechos.map(function (Yj) { return Math.max(Yj.p1.y, Yj.p2.y); }))) - Mi.margem * 1.6]], prio: 2 });
}
var Wj = {}, Xj = {}; Qj.trechos.forEach(function (Yj) { Xj[Yj.id] = 1; });
D(Ni.conexoes).forEach(function (Yj) {
if (!D(Yj.ramos).some(function (dk) { return Xj[dk]; })) return;
var Zj = D(Yj.ramos).filter(function (dk) { return !Xj[dk]; });
if (!Zj.length) return;
var _j = null; D(Ni.trechos).forEach(function (dk) { if (dk.id === Zj[0]) _j = dk; });
if (!_j || _j.sistema !== (Qj.trechos[0].sistema === "ventilacao" ? "ventilacao" : Qj.trechos[0].sistema)) return;
if (/^bar-.+-(barrilete|coletor)-\d+b?$/.test(E(_j.id))) return;
var $j = ej(Yj.y), ak = (Oi[_j.sistema] || {})[_j.id], bk = ak && ak.dn != null ? ak.dn : _j.dn, ck = _j.id + "|" + Math.round($j);
if (Wj[ck]) return; Wj[ck] = 1;
jj.push({ x1: Sj, y1: $j, x2: Sj + b.stub, y2: $j, camada: "HID-" + (g().SIGLA_SISTEMA[_j.sistema] || Tj) + "-TUBO", tipo: "tubo", trecho: _j.id }); ij.push([Sj, $j, Sj + b.stub, $j]);
kj.push({ tipo: "te", x: Sj, y: $j, r: Mi.rTe, camada: "HID-SIMBOLO", box: [Sj - Mi.rTe, $j - Mi.rTe, Sj + Mi.rTe, $j + Mi.rTe], id: Yj.id });
hj.push({ s: "DN " + bk + "  " + (dg(Yj.y, Ji.pavs) >= 0 ? "+" : "") + J(dg(Yj.y, Ji.pavs), 2), h: Wi, tipo: "dn", camada: "HID-TEXTO", trecho: _j.id, anchors: [[Sj + b.stub, $j], [Sj + b.stub * Mi.meio, $j]], prio: 3 });
gj.trechos.push(_j.id); fj.push(_j.id);
});
});
g().afastar(hj, kj, jj, lj, ij, Ji.avisos, { x0: Li.x, y0: Li.y, x1: Li.x + Li.w, y1: Li.y + Li.h });
aa(Ki, gj, 0, 0, Ji.chk);
Ji.prims.push(gj);
return { escala: "SEM ESCALA" };
}
function cg(Ji, Ki) { var Li = 0; D(Ki).forEach(function (Mi, Ni) { if (Ji >= Mi.cota) Li = Ni; }); return Li; }
function dg(Ji, Ki) {
var Li = null; D(Ki).forEach(function (Mi) { if (Mi.cota <= Ji + g().K.tolPiso_m && (Li == null || Mi.cota > Li.cota)) Li = Mi; });
return Li ? Ji - Li.cota : Ji;
}
function eg(Ji) {
var Ki = (Ji && Ji.sistemas) || {}, Li = [];
var Mi = t();
if (Mi) {
var Ni = Object.keys(Ki).filter(function (Pi) { return Ki[Pi]; });
if (Ki.esgoto) Ni.push("ventilacao");
if (!Ni.length) Ni = ["agua_fria", "esgoto", "ventilacao"];
var Oi = Mi.legenda(Ni).map(function (Pi) { return ["sis:" + Pi.sistema, Pi.texto]; });
if (Ki.gas) Oi.push(["linhaGAS", "Gás GLP (GAS) - cobre embutido, tubulação amarela"]);
if (Ki.incendio) Oi.push(["hidrante", "Hidrante / mangotinho"], ["extintor", "Extintor portátil"], ["cobertura", "Raio de cobertura do hidrante (alcance da mangueira)"], ["chuveiro", "Chuveiro automático (NBR 10897)"]);
return mg(Oi.concat([["rg", "Registro de gaveta (RG)"], ["rp", "Registro de pressão (RP)"], ["registro", "Registro de esfera (RE) / válvula de retenção (VR)"], ["hm", "Hidrômetro (H)"],
["cx:joelho90", "Joelho 90° / 45° (J)"], ["cx:curva90", "Curva 90° / 45° (C)"], ["cx:te", "Tê 90° (T)"], ["cx:juncao", "Junção 45° (Y)"], ["cx:luva", "Luva (L)"], ["cx:curva_transposicao", "Curva de transposição (" + b.simbCx.sigla + ")"], ["cx:reducao", "Redução (RD)"], ["cx:cap", "Cap / plugue (P)"], ["ponto", "Ponto de utilização (altura em m do piso acabado)"], ["caixa", "Caixa sifonada / ralo / caixa"], ["balao", tg()], ["cota", "Cota de comprimento (m)"]]));
}
if (Ki.agua_quente) Li.push(["linhaAQ", "Água quente (AQ)"]);
if (Ki.pluvial) Li.push(["linhaAP", "Águas pluviais (AP) - seta = sentido do escoamento"]);
if (Ki.industrial) Li.push(["linhaIND", "Fluido industrial (IND) - tubulação marrom"]);
if (Ki.gas) Li.push(["linhaGAS", "Gás GLP (GAS) - cobre embutido, tubulação amarela"]);
if (Ki.incendio) Li.push(["linhaIN", "Incêndio (IN) - tubulação vermelha"], ["hidrante", "Hidrante / mangotinho"], ["extintor", "Extintor portátil"], ["cobertura", "Raio de cobertura do hidrante (alcance da mangueira)"], ["chuveiro", "Chuveiro automático (NBR 10897)"]);
return mg(Li.concat([["linhaAF", "Água fria (AF)"], ["linhaES", "Esgoto (ES) - seta = sentido do escoamento"], ["linhaVE", "Ventilação (VE)"], ["rg", "Registro de gaveta (RG)"], ["rp", "Registro de pressão (RP)"], ["registro", "Registro de esfera (RE) / válvula de retenção (VR)"], ["hm", "Hidrômetro (H)"],
["cx:joelho90", "Joelho 90° / 45° (J)"], ["cx:curva90", "Curva 90° / 45° (C)"], ["cx:te", "Tê 90° (T)"], ["cx:juncao", "Junção 45° (Y)"], ["cx:luva", "Luva (L)"], ["cx:reducao", "Redução (RD)"], ["cx:cap", "Cap / plugue (P)"], ["ponto", "Ponto de utilização (altura em m do piso acabado)"], ["caixa", "Caixa sifonada / ralo / caixa"], ["balao", tg()], ["cota", "Cota de comprimento (m)"]]));
}
var fg = [["tubo", "TUBULAÇÕES"], ["reg", "REGISTROS E VÁLVULAS"], ["cx", "CONEXÕES"], ["outro", "DEMAIS SÍMBOLOS"]];
function gg(Ji) { return /^sis:|^linha/.test(Ji) ? "tubo" : /^(rg|rp|registro|hm)$/.test(Ji) ? "reg" : /^cx:/.test(Ji) ? "cx" : "outro"; }
function hg(Ji) {
var Ki = [], Li = E(Ji).replace(/\s*\(([A-Z0-9ÇÃÕ]{1,5})\)/g, function (Mi, Ni) { Ki.push(Ni); return ""; }).replace(/\s+/g, " ").replace(/\s+([,/-])/g, " $1").trim();
return { d: Li, s: Ki.join("/") };
}
function ig(Ji, Ki, Li, Mi) {
var Ni = b.legQuadro, Oi = Li - Ni.colSimb - Ni.colSigla - Ni.folga * 2, Pi = {}, Qi = [];
D(Ji).forEach(function (Ri) { var Si = gg(Ri[0]); (Pi[Si] = Pi[Si] || []).push(Ri); });
fg.forEach(function (Ri) {
if (!Pi[Ri[0]]) return;
Qi.push({ grupo: Ri[1], alt: Ki * Ni.grupo });
Pi[Ri[0]].forEach(function (Si) { var Ti = hg(Si[1]), Ui = Mi.quebrar(Ti.d, Ki, Oi); Qi.push({ k: Si[0], ls: Ui, s: Ti.s, alt: Math.max(Ni.linhaMin, Ui.length * Ki * b.notaLinha + Ni.folga * 2) }); });
});
return Qi;
}
function jg(Ji, Ki, Li, Mi) {
var Ni = Mi * b.tituloEntre + 1.5; if (!D(Ji).length) return Ni;
Ni += Ki * b.legQuadro.cab; ig(Ji, Ki, Li, f()).forEach(function (Oi) { Ni += Oi.alt; }); return Ni;
}
function kg(Ji, Ki, Li, Mi, Ni, Oi, Pi) {
var Qi = f(), Ri = b.legQuadro, Si = Li + Ri.colSimb, Ti = Li + Ni - Ri.colSigla, Ui = Oi * Ri.cab, Vi = Oi * Ri.letraCab, Wi = [];
Ji.texto(Li, Mi + Pi * Vg(), "LEGENDA", Pi, { peso: 0.26 }); Mi += Pi * b.tituloEntre + 1.5;
if (!D(Ki).length) return Mi;
var Xi = Mi;
Ji.fundo(Li, Mi, Ni, Ui, Ri.corCab);
Ji.texto(Li + Ri.colSimb / 2, Mi + Ui / 2 + Vi * 0.36, "SÍMBOLO", Vi, { al: "C", peso: 0.2 });
Ji.texto(Si + Ri.folga, Mi + Ui / 2 + Vi * 0.36, "DESCRIÇÃO", Vi, { peso: 0.2 });
Ji.texto(Ti + Ri.colSigla / 2, Mi + Ui / 2 + Vi * 0.36, "SIGLA", Vi, { al: "C", peso: 0.2 });
Mi += Ui; Ji.linha(Li, Mi, Li + Ni, Mi, "HID-TABELA");
ig(Ki, Oi, Ni, Qi).forEach(function (Yi) {
if (Yi.grupo) {
Ji.fundo(Li, Mi, Ni, Yi.alt, Ri.corGrupo); Ji.texto(Li + Ri.folga, Mi + Yi.alt / 2 + Oi * Ri.letraGrupo * 0.36, Yi.grupo, Oi * Ri.letraGrupo, { peso: 0.22 });
Wi.push([Mi, Mi + Yi.alt]); Mi += Yi.alt; Ji.linha(Li, Mi, Li + Ni, Mi, "HID-COTA"); return;
}
ng(Ji, Yi.k, Li + Ri.colSimb / 2, Mi + Yi.alt / 2);
Yi.ls.forEach(function (Zi, _i) { Ji.texto(Si + Ri.folga, Mi + Yi.alt / 2 - (Yi.ls.length - 1) * Oi * b.notaLinha / 2 + _i * Oi * b.notaLinha + Oi * 0.36, Zi, Oi, {}); });
if (Yi.s) Ji.texto(Ti + Ri.colSigla / 2, Mi + Yi.alt / 2 + Oi * 0.36, Yi.s, Oi, { al: "C", peso: 0.2 });
Mi += Yi.alt; Ji.linha(Li, Mi, Li + Ni, Mi, "HID-COTA");
});
Ji.linha(Li, Xi, Li + Ni, Xi, "HID-TABELA"); Ji.linha(Li, Mi, Li + Ni, Mi, "HID-TABELA"); Ji.linha(Li, Xi, Li, Mi, "HID-TABELA"); Ji.linha(Li + Ni, Xi, Li + Ni, Mi, "HID-TABELA");
[Si, Ti].forEach(function (Yi) { var Zi = Xi; Wi.forEach(function (_i) { if (_i[0] > Zi) Ji.linha(Yi, Zi, Yi, _i[0], "HID-TABELA"); Zi = _i[1]; }); if (Mi > Zi) Ji.linha(Yi, Zi, Yi, Mi, "HID-TABELA"); });
return Mi;
}
var lg = /^(sis:|linha(AF|AQ|ES|VE|AP)$)/;
function mg(Ji) { return Ji.filter(function (Ki) { return Ze(Ki[0]) && !lg.test(Ki[0]); }); }
function ng(Ji, Ki, Li, Mi) {
var Ni = g().K;
if (/^cx:/.test(Ki)) {
var Oi = Ki.slice(3), Pi = Math.SQRT1_2, Qi = /^joelho/.test(Oi) ? [[-1, 0], [0, 1]] : /^curva/.test(Oi) ? [[-1, 0], [0, 1]] : /^te/.test(Oi) ? [[-1, 0], [1, 0], [0, 1]] : /^juncao/.test(Oi) ? [[-1, 0], [1, 0], [-Pi, Pi]] : [[1, 0]];
if (/^curva_transposicao/.test(Oi)) Qi = [[1, 0]];
var Ri = 2.6; Qi.forEach(function (Wi) { Ji.linha(Li, Mi, Li + Wi[0] * Ri, Mi + Wi[1] * Ri, "HID-AF-TUBO"); });
if (/^luva|^reducao|^cap|^curva_transposicao/.test(Oi)) Ji.linha(Li - Ri, Mi, Li + (/^cap/.test(Oi) ? 0 : Ri), Mi, "HID-AF-TUBO");
ba(Ji, Oi, Li, Mi, Qi, "#000"); return;
}
if (Ki === "rg" || Ki === "rp") {
var Si = Ni.regC / 2; Ji.linha(Li - 2.5, Mi, Li - Si, Mi, "HID-AF-TUBO"); Ji.linha(Li + Si, Mi, Li + 2.5, Mi, "HID-AF-TUBO");
Ji.poli([[Li - Si, Mi - Si], [Li + Si, Mi + Si], [Li + Si, Mi - Si], [Li - Si, Mi + Si]], "HID-SIMBOLO", true);
Ji.linha(Li, Mi, Li, Mi - Si * 1.8, "HID-SIMBOLO");
if (Ki === "rp") Ji.circ(Li, Mi - Si * 2.3, Si * 0.5, "HID-SIMBOLO"); else Ji.linha(Li - Si * 0.7, Mi - Si * 1.8, Li + Si * 0.7, Mi - Si * 1.8, "HID-SIMBOLO");
return;
}
if (/^sis:/.test(Ki)) {
var Ti = Ki.slice(4), Ui = t();
Ji.linha(Li - 2.5, Mi, Li + 2.5, Mi, "HID-" + (O[Ti] || "AF") + "-TUBO");
if (Ui && Ui.temSeta(Ti)) Ji.cheio([[Li + 1.2, Mi], [Li - 0.8, Mi + 0.8], [Li - 0.8, Mi - 0.8]], "#000");
return;
}
if (Ki === "linhaIND") Ji.linha(Li - 2.5, Mi, Li + 2.5, Mi, "HID-IND-TUBO");
else if (Ki === "linhaGAS") Ji.linha(Li - 2.5, Mi, Li + 2.5, Mi, "HID-GAS-TUBO");
else if (Ki === "linhaAQ") Ji.linha(Li - 2.5, Mi, Li + 2.5, Mi, "HID-AQ-TUBO");
else if (Ki === "linhaAP") { Ji.linha(Li - 2.5, Mi, Li + 2.5, Mi, "HID-AP-TUBO"); Ji.cheio([[Li + 1.2, Mi], [Li - 0.8, Mi + 0.8], [Li - 0.8, Mi - 0.8]], "#000"); }
else if (Ki === "linhaIN") Ji.linha(Li - 2.5, Mi, Li + 2.5, Mi, "HID-IN-TUBO");
else if (Ki === "hidrante") { Ji.circ(Li, Mi, b.rPrumada, "HID-SIMBOLO"); Ji.linha(Li - b.rPrumada, Mi, Li + b.rPrumada, Mi, "HID-SIMBOLO"); Ji.linha(Li, Mi - b.rPrumada, Li, Mi + b.rPrumada, "HID-SIMBOLO"); }
else if (Ki === "extintor") Ji.ret(Li - b.rPrumada / 2, Mi - b.rPrumada / 2, b.rPrumada, b.rPrumada, "HID-SIMBOLO");
else if (Ki === "chuveiro") Ji.circ(Li, Mi, b.rPrumada / 2, "HID-SIMBOLO");
else if (Ki === "cobertura") Ji.circ(Li, Mi, b.rPrumada * 1.4, "HID-IN-COBERTURA");
else
if (Ki === "linhaAF") Ji.linha(Li - 2.5, Mi, Li + 2.5, Mi, "HID-AF-TUBO");
else if (Ki === "linhaES") { Ji.linha(Li - 2.5, Mi, Li + 2.5, Mi, "HID-ES-TUBO"); Ji.cheio([[Li + 1.2, Mi], [Li - 0.8, Mi + 0.8], [Li - 0.8, Mi - 0.8]], "#000"); }
else if (Ki === "linhaVE") Ji.linha(Li - 2.5, Mi, Li + 2.5, Mi, "HID-VE-TUBO");
else if (Ki === "hm") {
var Vi = Ni.regC * 0.9;
Ji.linha(Li - 2.5, Mi, Li - Vi, Mi, "HID-AF-TUBO"); Ji.linha(Li + Vi, Mi, Li + 2.5, Mi, "HID-AF-TUBO"); Ji.circ(Li, Mi, Vi, "HID-SIMBOLO");
d("HidHidrometro", "./hidhidrometro.js").glifoH(0, 0, Vi).forEach(function (Wi) { Ji.linha(Li + Wi[0], Mi + Wi[1], Li + Wi[2], Mi + Wi[3], "HID-SIMBOLO"); });
}
else if (Ki === "registro") { Ji.linha(Li - 1.2, Mi - 0.8, Li + 1.2, Mi + 0.8, "HID-SIMBOLO"); Ji.linha(Li - 1.2, Mi + 0.8, Li + 1.2, Mi - 0.8, "HID-SIMBOLO"); Ji.linha(Li - 1.2, Mi - 0.8, Li - 1.2, Mi + 0.8, "HID-SIMBOLO"); Ji.linha(Li + 1.2, Mi - 0.8, Li + 1.2, Mi + 0.8, "HID-SIMBOLO"); }
else if (Ki === "te") Ji.ponto(Li, Mi, Ni.rTe, "#000");
else if (Ki === "joelho") Ji.circ(Li, Mi, Ni.rJoelho, "HID-SIMBOLO");
else if (Ki === "ponto") Ji.circ(Li, Mi, Ni.rPonto, "HID-SIMBOLO");
else if (Ki === "caixa") Ji.ret(Li - Ni.caixaL / 2, Mi - Ni.caixaL / 2, Ni.caixaL, Ni.caixaL, "HID-SIMBOLO");
else if (Ki === "balao") Ji.circ(Li, Mi, Ni.rBalaoMin * 0.8, "HID-SIMBOLO");
else if (Ki === "cota") { Ji.linha(Li - 2.5, Mi, Li + 2.5, Mi, "HID-COTA"); Ji.linha(Li - 2.5 - 0.7, Mi + 0.7, Li - 2.5 + 0.7, Mi - 0.7, "HID-SIMBOLO"); Ji.linha(Li + 2.5 - 0.7, Mi + 0.7, Li + 2.5 + 0.7, Mi - 0.7, "HID-SIMBOLO"); [-2.5, 2.5].forEach(function (Wi) { Ji.linha(Li + Wi, Mi - 1.5, Li + Wi, Mi + 1.5, "HID-COTA"); }); }
}
function og(Ji) {
var Ki = p(), Li = [], Mi = {};
function Ni(Qi) { var Ri = Ki.chaveHumana ? Ki.chaveHumana(Ki.limpaFonte ? Ki.limpaFonte(Qi) : Qi) : Qi; Ri = (Ki.rotuloTema && Ki.rotuloTema(Ri)) || Ri;
return E(Ri).replace(/\b[a-z][a-z0-9]*(?:-[a-z0-9]+){2,}\b/g, "do modelo").replace(/\s+/g, " ").trim(); }
D(Ji && Ji.pendencias).forEach(function (Qi) {
var Ri = Qi.motivo || Qi.texto || Qi.chave; var Si = Ni(Ki.textoPendencia ? Ki.textoPendencia(Ri) : Ri); if (!Si || Mi[Si]) return;
Mi[Si] = 1; Li.push(Si);
});
var Oi = i(), Pi = Oi ? Oi.pontosUtilizacao(Ji) : [];
if (Oi && Oi.nadaVerificado(Pi)) Li.push("Pressão nos pontos de água: não calculada em nenhum dos " + Pi.length + " pontos (confira se a rede liga cada ponto à caixa d'água ou à rede pública). O quadro de pressões não sai nas pranchas.");
return Li;
}
function pg(Ji) {
return Ji && Ji.fixture ? [{ t: "TABELAS DE TESTE - NÃO É NORMA. PRANCHA NÃO PODE SER EMITIDA.", cor: b.vermelho }] : [];
}
function qg(Ji) {
var Ki = Ji.r, Li = [];
Li.push({ titulo: "NOTAS GERAIS", numerar: true, itens: [
"Diâmetros nominais (DN) em mm; cotas, alturas e níveis em m, medidos do piso acabado do pavimento.",
"O isométrico não tem escala: vale a cota. A planta tem a escala indicada em cada vista.",
"Os DN, vazões e declividades são os do dimensionamento (resultado do cálculo); conferir antes de executar.",
"Conferir em obra as cotas e o compatibilizado com os projetos de arquitetura, estrutura e elétrico antes de furar ou cortar elemento estrutural.",
"Declividade do esgoto indicada em cada trecho (i); nunca executar com declividade menor que a indicada. Onde aparece \"i ≥ X% (modelo Y%: corrigir)\", vale a mínima X%.",
"Os detalhes mostram a peça do modelo; vale a medida da ficha do fabricante escolhido."
].concat(D(Ki && Ki.dnAdotadoTexto), D(Ji.cfg && Ji.cfg.notasExtra)) });
var Mi = {}, Ni = [];
D(Ki && Ki.normas).forEach(function (Qi) {
var Ri = String(Qi.norma || Qi.titulo || Qi.chave || ""); if (!/\b(ABNT|NBR|NR|ISO|NFPA|ASTM|DIN|EN)\b/.test(Ri)) return;
var Si = Mi[Ri]; if (!Si) { Si = Mi[Ri] = { eds: [] }; Ni.push(Ri); }
var Ti = String(Qi.edicao || "").split(" (")[0].replace(/^vários?$/i, "").trim();
if (/^\d/.test(Ti) && Si.eds.indexOf(Ti) < 0) Si.eds.push(Ti);
});
var Oi = Ni.map(function (Qi) { var Ri = Mi[Qi]; return Qi + (Ri.eds.length && !/:\d{4}/.test(Qi) ? " (" + Ri.eds.join(" e ") + ")" : ""); });
Li.push({ titulo: "NORMAS USADAS NO CÁLCULO", itens: Oi.length ? Oi : [{ t: "Nenhuma tabela de norma carregada no cálculo.", cor: b.vermelho }] });
var Pi = pg(Ki, null);
if (Pi.length) Li.push({ titulo: "ITENS A CONFIRMAR", itens: Pi, cor: b.vermelho });
return Li;
}
var rg = [["AF", "AF-n coluna de água fria", "Coluna de AF (AF-n)"], ["SR", "SR-n sub-ramal de água fria", "sub-ramal (SR-n)"], ["AQ", "AQ-n coluna de água quente", "coluna de AQ (AQ-n)"],
["TQ", "TQ-n tubo de queda", "tubo de queda (TQ-n)"], ["TV", "TV-n coluna de ventilação", "coluna de ventilação (TV-n)"], ["AP", "AP-n condutor de águas pluviais", "condutor pluvial (AP-n)"]];
function sg() { var Ji = Xe; return rg.filter(function (Ki) { return !Ji || Ji.prum[Ki[0]]; }); }
function tg() {
var Ji = sg().map(function (Li) { return Li[2]; });
if (!Ji.length) return "Coluna de AF (AF-n) / sub-ramal (SR-n) / tubo de queda (TQ-n)";
var Ki = Ji.join(" / "); return Ki.charAt(0).toUpperCase() + Ki.slice(1);
}
function ug(Ji, Ki, Li, Mi, Ni, Oi) {
if (Ki === "coluna") { var Pi = Math.min(b.balaoCol.r * 0.7, Ni / 2 - 0.4), Qi = Math.max(1.8, Oi * 0.8); Ji.circ(Li, Mi, Pi, "HID-TITULO-FINO"); Ji.linha(Li - Pi, Mi, Li + Pi, Mi, "HID-TITULO-FINO"); Ji.texto(Li, Mi - 0.6, "Coluna", Qi, { al: "C" }); Ji.texto(Li, Mi + 0.6 + Qi * 0.72, "øDN", Qi, { al: "C" }); return; }
if (Ki === "xn") { var Ri = Math.min(2.8, Ni / 2 - 0.3); Ji.circ(Li, Mi, Ri, "HID-TITULO-FINO"); Ji.texto(Li, Mi + Oi * 0.3, "xn", Math.max(1.8, Oi * 0.8), { al: "C" }); return; }
if (Ki === "seta") { var Si = 6, Ti = Math.max(1.8, Oi * 0.7); Ji.texto(Li, Mi - 0.5, "Material / øDN", Ti, { al: "C" }); Ji.linha(Li - Si, Mi + 1.2, Li + Si, Mi + 1.2, "HID-TITULO-FINO"); Ji.cheio([[Li + Si, Mi + 1.2], [Li + Si - 1.6, Mi + 0.6], [Li + Si - 1.6, Mi + 1.8]], "#000"); }
}
function vg() {
var Ji = [["Tubulações verticais (coluna, tubo de queda, ventilação): nome em cima, diâmetro embaixo. A coluna que desvia guarda o nome" + (Xe && Xe.mudaDN ? "; a que muda de diâmetro traz os dois, de cima para baixo (ø50/40)" : "") + ".", "", null, "coluna"]];
sg().forEach(function (Ki) { var Li = String(Ki[1]).replace(/^\S+\s+/, ""); Ji.push([Li.charAt(0).toUpperCase() + Li.slice(1) + " (n = número da coluna)", Ki[0] + "-n"]); });
Ji.push(["DN, sentido do escoamento e material do tubo", "", null, "seta"]);
Ji.push(["Código de acessório do isométrico: x = sistema (F = água fria, Q = água quente, E = esgoto, ventilação e pluvial); n = número", "", null, "xn"]);
return Ji;
}
function wg() {
var Ji = Xe, Ki = [["agua_fria", "AF água fria"], ["agua_quente", "AQ água quente"], ["esgoto", "ES esgoto"], ["ventilacao", "VE ventilação"], ["pluvial", "AP águas pluviais"]];
var Li = Ki.filter(function (Oi) { return !Ji || Ji.sis[Oi[0]]; }).map(function (Oi) { return Oi[1]; });
var Mi = [];
void Li;
var Ni = sg().map(function (Oi) { return Oi[1]; });
if (Ni.length) Mi.push(Ni.join(" · "));
Mi.push("CS caixa sifonada · CI caixa de inspeção · CG caixa de gordura");
return Mi.concat(xg);
}
var xg = [
"RG registro de gaveta · RP registro de pressão · RE registro de esfera · VR válvula de retenção · VD válvula de descarga",
"ø diâmetro nominal (mm) · i declividade (%) · +0,60 altura do piso acabado (m)"];
function yg(Ji, Ki, Li) {
var Mi = b.legTab, Ni = {}, Oi = w();
D(Ji && Ji.estado && Ji.estado.familias).forEach(function (Pi) { var Qi = Li(Pi.id); if (Qi) Ni[Qi] = 1; });
D(Ki && Ki.acessorios).forEach(function (Pi) { var Qi = Mi.acess[Pi.acessorio]; if (Qi) Ni[Qi] = 1; });
D(Ki && Ki.pecas).forEach(function (Pi) { var Qi = Oi && Oi.siglaPeca ? Oi.siglaPeca(Pi.peca) : null; if (Qi) Ni[Qi] = 1; });
return Mi.pecas.filter(function (Pi) { return Ni[Pi[0]]; }).map(function (Pi) { return [Pi[1], Pi[0]]; });
}
function zg(Ji, Ki, Li, Mi) { var Ni = b.legTab, Oi = Ji.quebrar(Ki, Li, Mi - Ni.colSigla - Ni.folga * 2); return Math.max(Li * Ni.linha, Oi.length * Li * b.notaLinha + Ni.folga); }
function Ag(Ji) { return Ji && Ji[3] ? (b.simbLeg.alt[Ji[3]] || 0) : 0; }
function Bg(Ji, Ki, Li, Mi, Ni) {
var Oi = Ni * b.tituloEntre + 1.5 + Li * b.legTab.linha;
Ki.tabela.forEach(function (Pi) { Oi += Math.max(zg(Ji, Pi[0], Li, Mi), Ag(Pi)); });
return Oi + b.blocoEntre;
}
function Cg(Ji, Ki, Li, Mi, Ni, Oi, Pi, Qi) {
var Ri = b.legTab, Si = Pi * Ri.linha, Ti = Mi + Oi - Ri.colSigla;
Ji.texto(Mi, Ni + Qi * Vg(), Li.titulo, Qi, { peso: 0.26 }); Ni += Qi * b.tituloEntre + 1.5;
Ji.fundo(Mi, Ni, Oi, Si, Ri.corCab);
var Ui = Li.cab || Ri.cab;
Ji.texto(Mi + Ri.folga, Ni + Si / 2 + Pi * 0.36, Ui[0], Pi, { peso: 0.2 }); Ji.texto(Ti + Ri.colSigla / 2, Ni + Si / 2 + Pi * 0.36, Ui[1], Pi, { al: "C", peso: 0.2 });
var Vi = Ni; Ni += Si; Ji.linha(Mi, Ni, Mi + Oi, Ni, "HID-TABELA");
Li.tabela.forEach(function (Wi, Xi) {
var Yi = Ki.quebrar(Wi[0], Pi, Oi - Ri.colSigla - Ri.folga * 2), Zi = Math.max(zg(Ki, Wi[0], Pi, Oi), Ag(Wi));
if (Xi % 2 === 0) Ji.fundo(Mi, Ni, Oi, Zi, Ri.corZebra);
Yi.forEach(function (aj, bj) { Ji.texto(Mi + Ri.folga, Ni + Zi / 2 - (Yi.length - 1) * Pi * b.notaLinha / 2 + bj * Pi * b.notaLinha + Pi * 0.36, aj, Pi, {}); });
if (Wi[2]) { var _i = b.coresSis.amostra, $i = Math.min(_i[0], Ri.colSigla - 2); Ji.fundo(Ti + (Ri.colSigla - $i) / 2, Ni + (Zi - _i[1]) / 2, $i, _i[1], Wi[2]); Ji.add('<rect x="' + G(Ti + (Ri.colSigla - $i) / 2) + '" y="' + G(Ni + (Zi - _i[1]) / 2) + '" width="' + G($i) + '" height="' + G(_i[1]) + '" fill="none" stroke="#000" stroke-width="0.17" data-cor-sis="' + Wi[2] + '"/>'); }
else if (Wi[3]) ug(Ji, Wi[3], Ti + Ri.colSigla / 2, Ni + Zi / 2, Zi, Pi);
else Ji.texto(Ti + Ri.colSigla / 2, Ni + Zi / 2 + Pi * 0.36, Wi[1], Pi, { al: "C", peso: 0.2 });
Ni += Zi; Ji.linha(Mi, Ni, Mi + Oi, Ni, "HID-COTA");
});
Ji.linha(Mi, Vi, Mi, Ni, "HID-TABELA"); Ji.linha(Mi + Oi, Vi, Mi + Oi, Ni, "HID-TABELA"); Ji.linha(Ti, Vi, Ti, Ni, "HID-TABELA"); Ji.linha(Mi, Vi, Mi + Oi, Vi, "HID-TABELA");
return Ni + b.blocoEntre;
}
function Dg(Ji, Ki, Li, Mi, Ni) {
var Oi = f(), Pi = Ni * b.tituloEntre + 1.5;
Pi = jg(Ji, Li, Mi, Ni) + b.blocoEntre;
Ki.forEach(function (Qi) {
if (Qi.tabela) { Pi += Bg(Oi, Qi, Li, Mi, Ni); return; }
Pi += Ni * b.tituloEntre + 1.5;
Qi.itens.forEach(function (Ri, Si) { var Ti = Ri && typeof Ri === "object" ? Ri.t : Ri, Ui = Qi.numerar ? (Si + 1) + "- " : "- "; Pi += Oi.quebrar(Ti, Li, Mi - L(Ui, Li)).length * Li * b.notaLinha + b.notaEntre; });
Pi += b.blocoEntre;
});
return Pi;
}
function Eg(Ji, Ki, Li, Mi) {
var Ni = f().estilo().T, Oi = Ji.coluna, Pi = Ji.carimbo, Qi = Oi.w - 7, Ri = eg(Li), Si = Ni.quadro * b.tituloQuadro;
var Ti = (Pi.y - 3) - (Oi.y + 4) - (Mi ? b.qr + b.qrTexto * 2 + b.blocoEntre : 0);
var Ui = Ki.slice(), Vi = [], Wi = ["NORMAS USADAS NO CÁLCULO", "NOTAS GERAIS", "CONVENÇÕES", b.legTab.titulo, b.simbLeg.titulo, "OBSERVAÇÕES", b.coresSis.titulo, "ITENS A CONFIRMAR"];
var Xi = [Ni.nota, Ni.nota * 0.92, Ni.nota * 0.84, Ni.minimo];
function Yi(bj, cj) { for (var dj = 0; dj < Xi.length; dj++) if (Dg(Ri, bj.concat(cj || []), Xi[dj], Qi, Si) <= Ti) return Xi[dj]; return null; }
var Zi = { titulo: "VER FOLHA DE NOTAS", itens: [{ t: "-" }] }, _i = Yi(Ui);
for (var $i = 0; _i == null && $i < Wi.length; $i++) {
var aj = -1; Ui.forEach(function (bj, cj) { if (bj.titulo === Wi[$i]) aj = cj; });
if (aj < 0) continue;
Vi.push(Ui.splice(aj, 1)[0]);
_i = Yi(Ui, [Zi]);
}
return { leg: Ri, ficam: Ui, saem: Vi, h: _i == null ? Ni.minimo : _i, coube: _i != null, disp: Ti };
}
var Fg = "PRESSÕES NOS PONTOS (kPa)", Gg = ["NORMAS USADAS NO CÁLCULO", "NOTAS GERAIS", "CONVENÇÕES", Fg];
function Hg(Ji, Ki, Li, Mi, Ni) {
var Oi = f().estilo().T, Pi = (Ji.carimbo.y - 3) - (Ji.coluna.y + 4) - (Ni ? b.qr + b.qrTexto * 2 + b.blocoEntre : 0), Qi = pg(Li, Mi), Ri = Oi.quadro * b.tituloQuadro;
var Si = Ki.concat(Qi.length ? [{ titulo: "ITENS A CONFIRMAR", itens: Qi }] : []), Ti = [Oi.nota, Oi.nota * 0.92, Oi.nota * 0.84, Oi.minimo];
for (var Ui = 0; Ui < Ti.length; Ui++) if (Dg([], Si, Ti[Ui], Ji.coluna.w - 7, Ri) <= Pi) return Ti[Ui];
return null;
}
var Ig = /^(esqquadro|quadro|esquema|detalhes|redeExterna|pressoes|corte-sanitario|reservatorio)$/;
function Jg(Ji, Ki, Li, Mi) {
var Ni = f().estilo().T, Oi = Ki.area, Pi = [];
Ji.forEach(function (Qi, Ri) {
if (Ri === 0 || Qi.geo || Qi.usaColuna || !Ig.test(E(Qi.tipo))) return;
if (Qi.tipo === "detalhes") {
var Si = Gd(Ki, Li), Ti = D(Si.paginas[Qi.parte || 0]), Ui = Ti[Ti.length - 1];
if (Ui) {
var Vi = Ui.x + Ui.w, Wi = Ui.y + Ui.h, Xi = (Oi.w - 8) - Vi, Yi = Oi.h - 4 - Wi;
if (Xi > 40) Pi.push({ df: Qi, rect: { x: Oi.x + 6 + Vi, y: Oi.y + 4 + Ui.y, w: Math.min(Xi - 6, b.detalhe.notasLarg), h: Ui.h - 6 } });
if (Yi > 40) Pi.push({ df: Qi, rect: { x: Oi.x + 6, y: Oi.y + 4 + Wi, w: Math.min(Oi.w - 14, b.detalhe.notasLarg), h: Yi - 6 } });
}
}
var Zi = pg(Li, Qi), _i = [{ titulo: "", itens: [Mg(["00", "00", "00", "00"])] }];
Pi.push({ df: Qi, faixa: true, fixo: (Zi.length ? [{ titulo: "ITENS A CONFIRMAR", itens: Zi }] : []).concat(_i), w: Ki.coluna.w - 7, h: (Ki.carimbo.y - 3) - (Ki.coluna.y + 4) - (Mi ? b.qr + b.qrTexto * 2 + b.blocoEntre : 0) });
});
return Pi;
}
function Kg(Ji, Ki, Li, Mi, Ni) {
var Oi = f().estilo().T, Pi = Oi.quadro * b.tituloQuadro, Qi = Jg(Ji, Li, Mi, Ni), Ri = ae(Oi), Si = null;
for (var Ti = 0; Ti < Ri.length; Ti++) {
var Ui = Ki.slice(), Vi = [];
Qi.forEach(function (Wi) {
var Xi = D(Wi.fixo).slice(), Yi = [], Zi = Wi.faixa ? Wi.w : Wi.rect.w, _i = Wi.faixa ? Wi.h : Wi.rect.h;
Ui = Ui.filter(function ($i) { if (Dg([], Xi.concat([$i]), Ri[Ti], Zi, Pi) > _i) return true; Xi.push($i); Yi.push($i); return false; });
if (Yi.length) Vi.push({ vaga: Wi, blocos: Yi });
});
if (!Si || Ui.length < Si.resto.length) Si = { usos: Vi, resto: Ui, h: Ri[Ti] };
if (!Ui.length) break;
}
return Si;
}
function Lg(Ji) { return Og(Ji).replace(/^VER FOLHAS? /, "").replace(/ E /, " e ").replace(/ A /, " a "); }
function Mg(Ji) { return "Legenda: folha " + Ji[0] + "." + (Ji.length > 1 ? " Demais notas: folha" + (Ji.length > 2 ? "s " : " ") + Lg(Ji.slice(1)) + "." : ""); }
function Ng(Ji, Ki, Li) {
if (Li && Li.notasNaColuna) return { leg: null, ficam: D(Li.notasBlocos || Ji.saem).concat([{ titulo: "ITENS A CONFIRMAR", itens: [], cor: b.vermelho }]), saem: [], h: Li.notasNaColuna };
if (Ki === 0 || !Ji || (Li && Li.tipo === "notas")) return Ji;
var Mi = !Li || /^(planta|cortes|incendio|tratamento|ambientes|iso|perspectiva|isoprancha|mosaico|reservatorio)/.test(E(Li.tipo)), Ni = Gg.concat(Mi ? [] : [b.legTab.titulo]);
var Oi = {}; for (var Pi in Ji) if (Object.prototype.hasOwnProperty.call(Ji, Pi)) Oi[Pi] = Ji[Pi];
if (Li && /^(corte-sanitario|reservatorio)$/.test(E(Li.tipo))) Oi.leg = null;
Oi.ficam = D(Ji.ficam).filter(function (Qi) { return Ni.indexOf(Qi.titulo) < 0; });
Oi.saem = D(Ji.saem).concat(D(Ji.ficam).filter(function (Qi) { return Gg.indexOf(Qi.titulo) >= 0; }));
return Oi;
}
function Og(Ji) {
if (Ji.length < 2) return "VER FOLHA " + Ji[0];
var Ki = Ji.map(function (Mi) { return +(/(\d+)$/.exec(Mi) || [0, -9])[1]; }), Li = Ki.every(function (Mi, Ni) { return Ni === 0 || Mi === Ki[Ni - 1] + 1; });
if (Ji.length >= 3 && Li) return "VER FOLHAS " + Ji[0] + " A " + Ji[Ji.length - 1];
return "VER FOLHAS " + Ji.slice(0, -1).join(", ") + " E " + Ji[Ji.length - 1];
}
function Pg(Ji, Ki) {
var Li = Ki.mapaNotas, Mi = [], Ni = {};
if (!Li && Ki.folhaRef !== Ki.folhaNotas && Ji.some(function (Qi) { return D(Ki.titulosFicam).indexOf(Qi.titulo) >= 0; })) Li = {};
if (Li) Ji.forEach(function (Qi) { var Ri = Li[Qi.titulo] || (Ki.titulosFicam && Ki.titulosFicam.indexOf(Qi.titulo) >= 0 ? Ki.folhaRef : Ki.folhaNotas); if (Ni[Ri] == null) { Ni[Ri] = Mi.length; Mi.push({ nf: Ri, ts: [] }); } Mi[Ni[Ri]].ts.push(Qi.titulo); });
Mi.sort(function (Qi, Ri) { return (+(/(\d+)$/.exec(Qi.nf) || [0, 0])[1]) - (+(/(\d+)$/.exec(Ri.nf) || [0, 0])[1]); });
var Oi = Ji.some(function (Qi) { return Qi.titulo === "ITENS A CONFIRMAR"; }) ? b.vermelho : null;
if (Li && Mi.length > 1) return { titulo: Og(Mi.map(function (Qi) { return Qi.nf; })), itens: [{ t: Mi.map(function (Qi) { return Qi.ts.join(", ") + ": na folha " + Qi.nf; }).join("; ") + ".", cor: Oi }] };
var Pi = Li && Mi.length ? Mi[0].nf : Ki.folhaNotas;
return { titulo: "VER FOLHA " + Pi, itens: [{ t: Ji.map(function (Qi) { return Qi.titulo; }).join(", ") + ": na folha " + Pi + ".", cor: Oi }] };
}
function Qg(Ji, Ki, Li) {
var Mi = Ki.coluna, Ni = Ki.carimbo;
if (Li.qr) {
var Oi = Ni.y - 3 - b.qr - b.qrTexto * 1.6, Pi = Mi.x + (Mi.w - b.qr) / 2;
if (ee(Ji, Li.qr, Pi, Oi, b.qr)) {
Ji.texto(Mi.x + Mi.w / 2, Oi - b.qrTexto * 0.5, b.qrRot + " (aponte a câmera)", b.qrTexto, { al: "C", peso: 0.16 });
if (Li.qrAmb) Ji.texto(Mi.x + Mi.w / 2, Oi + b.qr + b.qrTexto * 1.1, ie(Li.qrAmb, b.qrTexto, Mi.w - 2 * b.qrTexto), b.qrTexto, { al: "C", peso: 0.16 });
}
}
}
function Rg(Ji, Ki, Li, Mi) {
if (Mi.folhaDef && Mi.folhaDef.usaColuna) { Tg(Ji, Ki, Mi, true); return true; }
var Ni = Ki.coluna, Oi = Ki.carimbo, Pi = Ji.E.T, Qi = Ni.x + 4, Ri = Ni.w - 7, Si = Ni.y + 4, Ti = Oi.y - 3 - (Mi.qr ? b.qr + b.qrTexto * 2 + b.blocoEntre : 0), Ui = f();
Ji.linha(Ni.x, Ni.y, Ni.x, Oi.y, "HID-MOLDURA");
var Vi = Li.leg, Wi = Pi.quadro * b.tituloQuadro, Xi = Li.h;
var Yi = Si;
if (Vi) { Yi = kg(Ji, Vi, Qi, Yi, Ri, Xi, Wi); Yi += b.blocoEntre; }
var Zi = Li.ficam.map(function (_i) {
if (_i.titulo !== "ITENS A CONFIRMAR" || !Mi.folhaDef) return _i;
var $i = Mi.primeira ? _i.itens : pg(Mi.r, Mi.folhaDef);
return $i.length ? { titulo: _i.titulo, itens: $i, cor: _i.cor } : null;
}).filter(Boolean);
if (!Mi.folhaNotas) Mi.folhaNotas = Mi.folhaRef;
if (Li.saem.length) Zi.push(Pg(Li.saem, Mi));
Yi = Sg(Ji, Ui, Zi, Qi, Yi, Ri, Xi, Wi, Ti);
if (Mi.folhaDef && Mi.folhaDef.notasBlocos) Ui.quebrar(Mg([Mi.folhaRef].concat(D(Mi.folhasNotas).filter(function (_i) { return _i !== Mi.numero; }))), Xi, Ri).forEach(function (_i) { Ji.texto(Qi, Yi + Xi * Vg(), _i, Xi, {}); Yi += Xi * b.notaLinha; });
if (Mi.qr) Qg(Ji, Ki, Mi);
return Yi <= Ti + 0.5;
}
function Sg(Ji, Ki, Li, Mi, Ni, Oi, Pi, Qi, Ri) {
Li.forEach(function (Si) {
if (Si.tabela) { Ni = Cg(Ji, Ki, Si, Mi, Ni, Oi, Pi, Qi); return; }
Ji.texto(Mi, Ni + Qi * Vg(), Si.titulo, Qi, { peso: 0.26, cor: Si.cor });
Ni += Qi * b.tituloEntre + 1.5;
Si.itens.forEach(function (Ti, Ui) {
var Vi = Ti && typeof Ti === "object" ? Ti : { t: E(Ti) }, Wi = Si.numerar ? (Ui + 1) + "- " : "- ", Xi = L(Wi, Pi);
Ji.texto(Mi, Ni + Pi * Vg(), Wi, Pi, { cor: Vi.cor || Si.cor });
Ki.quebrar(Vi.t, Pi, Oi - Xi).forEach(function (Yi) { if (Ni + Pi < Ri + 0.5) Ji.texto(Mi + Xi, Ni + Pi * Vg(), Yi, Pi, { cor: Vi.cor || Si.cor }); Ni += Pi * b.notaLinha; });
Ni += b.notaEntre;
});
Ni += b.blocoEntre;
});
return Ni;
}
function Tg(Ji, Ki, Li, Mi) {
var Ni = Ki.coluna, Oi = Ki.carimbo, Pi = f().estilo().T, Qi = Pi.nota, Ri = Ni.w - 7, Si = Ni.x + 4, Ti = [];
var Ui = [Li.folhaRef]; if (Li.folhaNotas && Li.folhaNotas !== Li.folhaRef) Ui.push(Li.folhaNotas);
var Vi = pg(Li.r, Li.folhaDef);
if (Vi.length) { Ti.push({ t: "ITENS A CONFIRMAR", cor: b.vermelho }); Vi.forEach(function (Zi) { f().quebrar("- " + E(Zi && typeof Zi === "object" ? Zi.t : Zi), Qi, Ri).forEach(function (_i) { Ti.push({ t: _i, cor: b.vermelho }); }); }); }
f().quebrar("Legenda, cores, símbolos, notas e normas: folha" + (Ui.length > 1 ? "s " : " ") + (D(Li.folhasNotas).length && Li.folhasNotas.indexOf(Li.folhaRef) < 0 ? Lg([Li.folhaRef].concat(Li.folhasNotas)) : Ui.join(" e ")) + ".", Qi, Ri).forEach(function (Zi) { Ti.push({ t: Zi }); });
var Wi = Li.qr ? b.qr + b.qrTexto * 2 + b.blocoEntre : 0, Xi = Ti.length * Qi * b.notaLinha + Wi + 5;
if (Mi) {
var Yi = Oi.y - Xi + 2;
Ti.forEach(function (Zi) { Ji.texto(Si, Yi + Qi * Vg(), Zi.t, Qi, { cor: Zi.cor }); Yi += Qi * b.notaLinha; });
if (Li.qr) Qg(Ji, Ki, Li);
}
return Xi;
}
function Ug(Ji, Ki) { var Li = Tg(null, Ji, Ki, false), Mi = Ji.area.y; return Ji.semColuna ? null : { x: Ji.coluna.x + 3, y: Mi, w: Ji.coluna.w - 6, h: Ji.carimbo.y - Li - 2 - Mi }; }
function Vg() { return g().K.base; }
function Wg(Ji, Ki) {
var Li = b.isos, Mi = (Ji.w - (Li.colunas - 1) * Li.gap) / Li.colunas, Ni = (Ji.h - (Li.linhas - 1) * Li.gap) / Li.linhas, Oi = [], Pi, Qi;
function Ri(Si, Ti, Ui, Vi) { return { x: Ji.x + Si * (Mi + Li.gap), y: Ji.y + Ti * (Ni + Li.gap), w: Ui * Mi + (Ui - 1) * Li.gap, h: Vi * Ni + (Vi - 1) * Li.gap }; }
for (Qi = 0; Qi < Li.linhas; Qi++) for (Pi = 0; Pi < Li.colunas; Pi++) { if (Ki && Pi < Li.geral && Qi < Li.geral) continue; Oi.push(Ri(Pi, Qi, 1, 1)); }
return { geral: Ki ? Ri(0, 0, Li.geral, Li.geral) : null, celulas: Oi };
}
function Xg(Ji, Ki, Li, Mi, Ni, Oi) {
var Pi = Ji.D, Qi = b.isos, Ri = Pi.E.T, Si = Ki.h - Qi.faixa, Ti = {}, Ui, Vi = Qi.circulo;
for (Ui in Ji) if (Object.prototype.hasOwnProperty.call(Ji, Ui)) Ti[Ui] = Ji[Ui];
Ti.cfg = {}; for (Ui in Ji.cfg) if (Object.prototype.hasOwnProperty.call(Ji.cfg, Ui)) Ti.cfg[Ui] = Ji.cfg[Ui];
Ti.cfg.mostrarCalculo = false;
Ti.persp = Ni; Ti.raster = Oi ? null : ef(Ni); Ti.areaPersp = { x: Ki.x, y: Ki.y, w: Ki.w, h: Si }; Ti.semLegenda = true; Ti.perspKMax = Qi.kMax; Ti.perspMargem = Qi.margem; Ti.titulo = "";
if (Oi) Df(Ti); else Lf(Ti);
var Wi = Ki.y + Si, Xi = Wi + Qi.faixa / 2, Yi = Ki.x + Vi, Zi = "SEM ESCALA", _i = L(Zi, Ri.escala), $i = Ri.titulo, aj = Yi + Vi + Vi / 2, bj = Ki.w - (aj - Ki.x) - _i - Vi;
Pi.linha(Ki.x, Wi, Ki.x + Ki.w, Wi, "HID-SIMBOLO");
Pi.circ(Yi, Xi, Vi, "HID-SIMBOLO");
Pi.texto(Yi, Xi, String(Li), Ri.detalhe, { al: "C", meio: true, attr: ' data-detalhe="' + Li + '"' });
if (L(Mi, $i) > bj) $i = $i * bj / L(Mi, $i) * Qi.fracTitulo;
Pi.texto(aj, Xi, Mi, $i, { peso: Qi.penaTitulo, meio: true, attr: ' data-titulo="1"' });
Pi.texto(Ki.x + Ki.w, Xi, Zi, Ri.escala, { al: "D", meio: true });
return Ti;
}
function Yg(Ji, Ki) {
var Li = {}, Mi, Ni = {}, Oi = {};
for (Mi in Ji) if (Object.prototype.hasOwnProperty.call(Ji, Mi)) Li[Mi] = Ji[Mi];
for (Mi in Ji.rede) if (Object.prototype.hasOwnProperty.call(Ji.rede, Mi)) Ni[Mi] = Ji.rede[Mi];
Ni.trechos = D(Ji.rede.trechos).filter(function (Pi) { return Ki.indexOf(Pi.sistema) >= 0; }); Ni.trechos.forEach(function (Pi) { Oi[Pi.id] = 1; });
Ni.conexoes = D(Ji.rede.conexoes).filter(function (Pi) { return Ki.indexOf(Pi.sistema) >= 0; });
Ni.pecas = D(Ji.rede.pecas).filter(function (Pi) { return Ki.indexOf(Pi.sistema) >= 0; });
Ni.ligacoes = D(Ji.rede.ligacoes).filter(function (Pi) { return Oi[Pi.trecho]; });
Ni.acessorios = D(Ji.rede.acessorios).filter(function (Pi) { return !Pi.sistema || Ki.indexOf(Pi.sistema) >= 0; });
Li.rede = Ni; Li.redeTotal = Ji.redeTotal || Ji.rede;
return Li;
}
function Zg(Ji, Ki, Li, Mi, Ni) {
var Oi = b.isos, Pi = [], Qi = Ni.length > 1 ? " - " + Ki.nome.toUpperCase() : "", Ri = Ki.base != null ? Ki.base : Ki.cota - b.cortePiso, Si = Ki.sup != null ? Ki.sup : Ki.topo, Ti = g().K.tolPiso_m;
var Ui = [], Vi = [];
D(Ji.rede.trechos).forEach(function (dj) {
var ej = (dj.p1.y + dj.p2.y) / 2; if (dj.sistema === "incendio" || ej < Ri - Ti || ej >= Si) return;
Ui.push(dj.p1.x, dj.p2.x); Vi.push(dj.p1.z, dj.p2.z);
});
if (!Ui.length) return Pi;
var Wi = b.folgaAmb, Xi = null;
try { Xi = Te(Ji, { x0: Math.min.apply(null, Ui) - Wi, x1: Math.max.apply(null, Ui) + Wi, z0: Math.min.apply(null, Vi) - Wi, z1: Math.max.apply(null, Vi) + Wi }, Ki); } catch (dj) { Xi = null; Ji.avisos.push("ISO - GERAL: " + (dj && dj.message || dj)); }
if (Xi) Pi.push({ titulo: "ISO - GERAL" + Qi, pz: Xi, geral: true });
[["AF", ["agua_fria", "agua_quente"]], ["ES", ["esgoto", "ventilacao"]]].forEach(function (dj) {
var ej = dj[1].filter(function (gj) { return Mi.indexOf(gj) >= 0 || (gj === "ventilacao" && Mi.indexOf("esgoto") >= 0); }); if (!ej.length) return;
var fj = Yg(Ji, ej);
Li.forEach(function (gj) {
if (!Ub(Ji, gj, Ki)) return;
if (!kc(gj, ej)) return;
var hj = null; try { hj = Te(fj, gj, Ki); } catch (ij) { hj = null; Ji.avisos.push(dj[0] + " - " + E(gj.nome) + ": " + (ij && ij.message || ij)); }
if (hj && Vb(hj)) hj = null;
if (hj) Pi.push({ titulo: dj[0] + " - " + E(gj.nome).toUpperCase() + Qi, pz: hj, porAmbiente: true });
});
});
var Yi = Dc(Ji.modelo).filter(function (dj) { return isFinite(dj.x) && isFinite(dj.z) && isFinite(dj.y) && dj.y >= Ri - Ti && dj.y < Si; });
if (Yi.length && D(Li).length > 1) {
var Zi = [], _i = [], $i = Infinity;
Yi.forEach(function (dj) { var ej = (dj.diametro || Oi.caixaMeia * 2) / 2; Zi.push(dj.x - ej, dj.x + ej); _i.push(dj.z - ej, dj.z + ej); $i = Math.min($i, dj.y); });
var aj = {}; for (var bj in Ki) if (Object.prototype.hasOwnProperty.call(Ki, bj)) aj[bj] = Ki[bj];
aj.base = -Infinity; aj.sup = Infinity; aj.cota = Math.min(Ki.cota, $i);
var cj = null;
try { cj = Te(Ji, { x0: Math.min.apply(null, Zi) - Oi.alcance, x1: Math.max.apply(null, Zi) + Oi.alcance, z0: Math.min.apply(null, _i) - Oi.alcance, z1: Math.max.apply(null, _i) + Oi.alcance }, aj); } catch (dj) { cj = null; Ji.avisos.push("CAIXA D'ÁGUA: " + (dj && dj.message || dj)); }
if (cj) { cj.produtos = true; Pi.push({ titulo: "CAIXA D'ÁGUA" + Qi, pz: cj }); }
}
return Pi;
}
function _g(Ji, Ki) {
var Li = [], Mi = 0, Ni = 0;
while (Mi < Ji.length) {
var Oi = Wg(Ki.area, !Li.length && Ji[0].geral === true), Pi = [];
if (Oi.geral) { Ni++; Pi.push({ rect: Oi.geral, num: Ni, v: Ji[Mi++] }); }
Oi.celulas.forEach(function (Qi) { if (Mi < Ji.length) { Ni++; Pi.push({ rect: Qi, num: Ni, v: Ji[Mi++] }); } });
Li.push(Pi);
}
return Li;
}
function $g(Ji, Ki) {
var Li = b.auto.gap, Mi = !(Ki > 0) || Ki >= 5 ? 3 : (Ki === 4 ? 2 : Ki), Ni = !(Ki > 0) || Ki >= 4 ? 2 : 1, Oi = Ji.h - b.titulo, Pi = (Ji.w - (Mi - 1) * Li) / Mi, Qi = (Oi - (Ni - 1) * Li) / Ni, Ri = [];
for (var Si = 0; Si < Mi * Ni; Si++) Ri.push({ x: Ji.x + (Si % Mi) * (Pi + Li), y: Ji.y + b.titulo + Math.floor(Si / Mi) * (Qi + Li), w: Pi, h: Qi });
return { celulas: Ri, cw: Pi, ch: Qi, cols: Mi };
}
function ah(Ji, Ki) {
var Li = b.auto.gap, Mi = [], Ni = 0, Oi = 0, Pi, Qi = Ji.celulas[0].x, Ri = 0.5;
for (Pi = 0; Pi < Ji.cols; Pi++) { Mi.push(Math.max.apply(null, [0].concat(Ki.map(function (Ti) { return Ti[Pi] ? Ti[Pi].iso.w : 0; })))); if (Mi[Pi] > Ji.cw + Ri) Oi += Mi[Pi] - Ji.cw; else Ni += Ji.cw - Mi[Pi]; }
if (Oi > Ni + Ri) return null;
var Si = Oi > 0 && Ni > 0 ? Math.min(1, Oi / Ni) : 0;
return Mi.map(function (Ti) { var Ui = Ti > Ji.cw + Ri ? Ti : Ji.cw - (Ji.cw - Ti) * Si, Vi = { x: Qi, w: Ui }; Qi += Ui + Li; return Vi; });
}
function bh(Ji) {
var Ki = {}; Ji.forEach(function (Ni) { Ki[E(Ni.iso.sistema)] = 1; });
var Li = { agua_fria: "ÁGUA FRIA", esgoto: "ESGOTO", agua_quente: "ÁGUA QUENTE" }, Mi = Object.keys(Ki).map(function (Ni) { return Li[Ni] || Ni.toUpperCase(); });
return "ISOMÉTRICOS - " + Mi.join(" E ") + " - " + Ji.map(function (Ni) { return E(Ni.iso.grupo || Ni.titulo).toUpperCase(); }).filter(function (Ni, Oi, Pi) { return Pi.indexOf(Ni) === Oi; }).join("; ");
}
function ch(Ji, Ki, Li, Mi) {
var Ni = Li.celulas.length, Oi = [], Pi = null, Qi = 0, Ri = 0, Si = -1;
Ji.forEach(function (Ti) {
var Ui = Ti.tipo === "iso" && Ti.iso && !Ti.iso.geral && Ti.iso.h <= Li.ch - b.auto.tituloCel + 0.5 && ah(Li, [[{ iso: Ti.iso }]]);
if (!Ui) { Oi.push(Ti); return; }
var Vi = { rect: null, iso: Ti.iso, titulo: Ti.titulo }, Wi = Pi ? Pi.linhas[Pi.linhas.length - 1] : null;
if (Wi && (Wi.length >= Li.cols || !ah(Li, Pi.linhas.slice(0, -1).concat([Wi.concat([Vi])])))) {
if (Pi.linhas.length * Li.cols < Ni && ah(Li, Pi.linhas.concat([[Vi]]))) Pi.linhas.push([]); else Pi = null;
}
if (!Pi) {
Pi = { id: "isolinha-" + (++Qi), titulo: "", tipo: "isolinha", grupo: "isometricos", itens: [], linhas: [[]] };
Oi.push(Pi);
}
Pi.itens.push(Vi); Pi.linhas[Pi.linhas.length - 1].push(Vi); Ri++;
});
Oi.forEach(function (Ti) {
if (Ti.tipo !== "isolinha" || !Ti.linhas) return;
var Ui = ah(Li, Ti.linhas);
Ti.linhas.forEach(function (Vi, Wi) { Vi.forEach(function (Xi, Yi) { var Zi = Li.celulas[Wi * Li.cols]; Xi.rect = { x: Ui[Yi].x, y: Zi.y, w: Ui[Yi].w, h: Zi.h }; }); });
delete Ti.linhas;
Ti.titulo = bh(Ti.itens);
});
if (Ri) Mi.push("Isométricos de linha: " + Ri + " desenho(s) arrumados em " + Qi + " folha(s) (até " + Ni + " por folha), em vez de uma folha para cada.");
return Oi;
}
function dh(Ji, Ki, Li, Mi, Ni) {
var Oi = tf(), Pi = null, Qi = {}; if (!Oi || !Oi.isoGeral) return null;
try { Pi = Oi.isoGeral(Ji, Ki, uf(Ji)); } catch (Ui) { Pi = null; } if (!Pi) return null;
var Ri = D(Ki.linhas).filter(function (Ui) { return Ui.tipo === "planta"; });
Ri.forEach(function (Ui) { Ji.D.add('<line x1="' + G(Ui.x1 + Li) + '" y1="' + G(Ui.y1 + Mi) + '" x2="' + G(Ui.x2 + Li) + '" y2="' + G(Ui.y2 + Mi) + '" stroke="' + b.geralIso.corPlanta + '" stroke-width="' + b.geralIso.penaPlanta + '" stroke-linecap="round" data-cam="HID-CONTEXTO"/>'); });
var Si = Pi.desenhar(Ji.D, Li, Mi, Ni); Si.linhas = D(Si.linhas).filter(function (Ui) { return Ui.tipo !== "planta"; });
for (var Ti in Ki) Qi[Ti] = Ki[Ti];
D(Ki.simbolos).forEach(function (Ui) { if (Ui.tipo === "seta" && Ui.ang != null) Oi.setaTubo(Ji.D, Li + Ui.x, Mi + Ui.y, Math.cos(Ui.ang), Math.sin(Ui.ang), 9); });
Qi.textos = Si.textos; Qi.linhas = Si.linhas.map(function (Ui) { if (Ui.tipo !== "tubo" && Ui.tipo !== "reservatorio" && Ui.tipo !== "registro") return Ui; var Vi = {}; for (var Wi in Ui) Vi[Wi] = Ui[Wi]; Vi.oculto = true; return Vi; });
Qi.simbolos = D(Ki.simbolos).filter(function (Ui) { return Ui.tipo !== "no" && Ui.tipo !== "caixa" && Ui.tipo !== "ponto" && Ui.tipo !== "seta"; });
return Qi;
}
function eh(Ji, Ki, Li) {
var Mi = Ki.rect, Ni = Ki.iso, Oi = b.auto.tituloCel, Pi = Mi.x + (Mi.w - Ni.w) / 2, Qi = Mi.y + Oi + (Mi.h - Oi - Ni.h) / 2;
var Ri = [Mi.x + 1, Mi.y + Oi + 1, Mi.x + Mi.w - 1, Mi.y + Mi.h - 1];
function Si(Wi, Xi, Yi, Zi) {
var _i = Ni.geral ? dh(Wi, Ni, Yi, Zi, Xi) : null;
aa(Wi.D, _i || Ni, Yi, Zi, Wi.chk);
Wi.prims.push(_i || Ni);
return _i || Ni;
}
if (Li > 1) {
var Ti = hi(Ji, function (Wi) { return Si(Wi, [-1e4, -1e4, 1e4, 1e4], 0, 0); });
var Ui = Ti.caixa, Vi = xi(Mi);
if (Ui) {
fi(Ji.D, Ji.chk, Ti.T, Ti.chk, Li, (Ui.x0 + Ui.x1) / 2, (Ui.y0 + Ui.y1) / 2, Vi.x + Vi.w / 2, Vi.y + Vi.h / 2);
D(Ti.c.avisos).forEach(function (Wi) { Ji.avisos.push(Wi); }); D(Ti.c.prims).forEach(function (Wi) { Ji.prims.push(Wi); });
return;
}
}
Si(Ji, Ri, Math.max(Mi.x, Pi), Math.max(Mi.y + Oi, Qi));
}
function fh(Ji, Ki) {
var Li = b.auto.tituloCel, Mi = function (Pi, Qi) { eh(Pi, Qi, 1); };
var Ni = Ki.n0 || Ki.soLivre ? 1 : ni(Ji, Ki, Mi), Oi = Ki.n0 || (Ji.semLivre && !Ki.soLivre) ? null : oi(Ji, Ki, Ni, Mi);
if (Oi) Ni = Oi.k;
(Oi ? Oi.itens : Ki.itens).forEach(function (Pi, Qi) {
Qi += (Ki.n0 || 0) + (Ki.num0 || 0);
if (Pi.esquema) { Ji.D._nVistaRv = Qi; var Ri = Ji.D._tituloK; Ji.D._tituloK = b.tituloVista.kCelula; bg(Bh(Ji, Pi.rect, { tituloEsq: Pi.titulo })); Ji.D._tituloK = Ri; return; }
var Si = Pi.rect, Ti = Pi.iso;
Ji.D._tituloK = Pi.kTit || b.tituloVista.kCelula; Ji.D._tituloMaxW = Si.w - 4;
W(Ji.D, Si.x + 2, Si.y + 1, Ti.geral ? Pi.titulo : oh(Pi.titulo), Ti.geral ? b.geralIso.sub : "SEM ESCALA", Qi + 1);
Ji.D._tituloK = Ji.D._tituloMaxW = null;
eh(Ji, Pi.miolo ? { rect: Pi.miolo, iso: Ti } : Pi, Ni);
(Ti.avisos || []).forEach(function (Ui) { Ji.avisos.push("Folha " + I(Ji.n) + ": " + Ui); });
});
return { escala: "SEM ESCALA" };
}
function gh(Ji, Ki) {
D(Ki.itens).forEach(function (Li) { Wa(Ji.D, "iso", "sem", Li.rect, function () { Xg(Ji, Li.rect, Li.num, Li.v.titulo, Li.v.pz); }, Li.v.pz && Li.v.pz.chave); });
return { escala: "SEM ESCALA" };
}
function hh(Ji) { var Ki = [], Li = /-?\d*\.?\d+(?:e-?\d+)?/gi, Mi; while ((Mi = Li.exec(Ji))) Ki.push(parseFloat(Mi[0])); return Ki; }
function ih(Ji) {
var Ki = Ji.indexOf('data-corpo="1"'), Li = Ji.indexOf("data-folha-moldura"), Mi = Ki >= 0 ? Ji.slice(Ki, Li > Ki ? Li : undefined) : Ji;
var Ni = Infinity, Oi = Infinity, Pi = -Infinity, Qi = -Infinity, Ri = 0;
function Si(fj, gj) { if (isFinite(fj) && isFinite(gj)) { if (fj < Ni) Ni = fj; if (fj > Pi) Pi = fj; if (gj < Oi) Oi = gj; if (gj > Qi) Qi = gj; } }
var Ti = /<(line|rect|circle|polygon|polyline|path|image)\b([^>]*)>/g, Ui;
while ((Ui = Ti.exec(Mi))) {
var Vi = Ui[1], Wi = pe(Ui[2]), Xi = true;
if (Vi === "line") { Si(+Wi.x1, +Wi.y1); Si(+Wi.x2, +Wi.y2); }
else if (Vi === "rect" || Vi === "image") { if (/fill="#fff(fff)?"[^>]*stroke="none"/.test(Ui[2]) && Vi === "rect") Xi = false; else { Si(+Wi.x, +Wi.y); Si(+Wi.x + +Wi.width, +Wi.y + +Wi.height); } }
else if (Vi === "circle") { var Yi = +Wi.r || 0; Si(+Wi.cx - Yi, +Wi.cy - Yi); Si(+Wi.cx + Yi, +Wi.cy + Yi); }
else if (Vi === "polygon" || Vi === "polyline") { var Zi = hh(Wi.points || ""); for (var _i = 0; _i + 1 < Zi.length; _i += 2) Si(Zi[_i], Zi[_i + 1]); }
else if (Vi === "path") { var $i = /([MLHVCSQTAZ])([^MLHVCSQTAZ]*)/gi, aj; while ((aj = $i.exec(Wi.d || ""))) { var bj = aj[1], cj = hh(aj[2]); if (/[ML]/i.test(bj)) for (var dj = 0; dj + 1 < cj.length; dj += 2) Si(cj[dj], cj[dj + 1]); else if (/[CSQT]/i.test(bj)) for (var ej = 0; ej + 1 < cj.length; ej += 2) Si(cj[ej], cj[ej + 1]); else if (/A/i.test(bj) && cj.length >= 7) Si(cj[5], cj[6]); } }
if (Xi) Ri++;
}
return Pi >= Ni ? { x0: Ni, y0: Oi, x1: Pi, y1: Qi, nPrim: Ri } : null;
}
function jh(Ji, Ki) {
var Li = ih(Ji); if (!Li || !Ki) return 0;
var Mi = Math.max(0, Math.min(Li.x1, Ki.x + Ki.w) - Math.max(Li.x0, Ki.x)), Ni = Math.max(0, Math.min(Li.y1, Ki.y + Ki.h) - Math.max(Li.y0, Ki.y));
return Math.min(1, (Mi * Ni) / (Ki.w * Ki.h));
}
function kh(Ji) { return _e(Ji); }
function lh(Ji, Ki, Li) {
var Mi = kh(Ji), Ni = b.isos, Oi = Math.max(Mi.u1 - Mi.u0, 1e-6), Pi = Math.max(Mi.v1 - Mi.v0, 1e-6);
return Math.min((Ki - 2 * Ni.margem) / Oi, (Li - Ni.faixa - 2 * Ni.margem) / Pi, Ni.kMax, b.perspKMax);
}
function mh(Ji, Ki) {
var Li = b.auto.gap, Mi = Ki <= 1 ? 1 : (Ki === 2 ? (Ji.w >= Ji.h * 0.9 ? 1 : 2) : 2), Ni = Math.ceil(Ki / Mi), Oi = (Ji.w - (Mi - 1) * Li) / Mi, Pi = (Ji.h - (Ni - 1) * Li) / Ni, Qi = [];
for (var Ri = 0; Ri < Ki; Ri++) Qi.push({ x: Ji.x + (Ri % Mi) * (Oi + Li), y: Ji.y + Math.floor(Ri / Mi) * (Pi + Li), w: Oi, h: Pi });
return { cols: Mi, rows: Ni, celulas: Qi, cw: Oi, ch: Pi };
}
function nh(Ji) { return E(Ji && Ji.nome) + "|" + (Ji ? Ji.cota : ""); }
function oh(Ji) { return E(Ji).replace(/^ISOMÉTRICO - /, "").replace(/^PERSPECTIVA ISOMÉTRICA - /, "PERSPECTIVA - ").replace(/^ESQUEMA ISOMÉTRICO - /, "ESQUEMA - "); }
function ph(Ji) {
var Ki = [], Li = [];
Ji.forEach(function (Mi) { var Ni = Mi.indexOf(" - "), Oi = Ni < 0 ? "" : Mi.slice(0, Ni), Pi = Ni < 0 ? Mi : Mi.slice(Ni + 3); if (Oi && Ki.indexOf(Oi) < 0) Ki.push(Oi); if (Li.indexOf(Pi) < 0) Li.push(Pi); });
return "ISOMÉTRICOS - " + (Ki.length ? Ki.join(" E ") + " - " : "") + Li.join("; ");
}
function qh(Ji, Ki, Li, Mi) {
if (Li && (Li.mosaico === false || Li.agrupar === false)) return Ji;
var Ni = b.auto, Oi = {}, Pi = [];
Ji.forEach(function (Ui) {
if (!((Ui.tipo === "perspectiva" || Ui.tipo === "esquemaIso") && Ui.persp && !Ui.geo)) return;
var Vi = nh(Ui.pv); if (!Oi[Vi]) { Oi[Vi] = []; Pi.push(Vi); } Oi[Vi].push(Ui);
});
var Qi = {}, Ri = {}, Si = 0;
Pi.forEach(function (Ui) {
var Vi = Oi[Ui], Wi = null, Xi = [];
Vi.forEach(function ($i) {
var aj = mh(Ki.area, Ni.mosaicoMax);
if (lh($i.persp, aj.cw, aj.ch) < Ni.kCelulaMin) return;
if (!Wi || Wi.length >= Ni.mosaicoMax) { Wi = []; Xi.push(Wi); }
Wi.push($i);
});
var Yi = mh(Ki.area, 2), Zi = Vi.filter(function ($i) { return lh($i.persp, mh(Ki.area, Ni.mosaicoMax).cw, mh(Ki.area, Ni.mosaicoMax).ch) < Ni.kCelulaMin && lh($i.persp, Yi.cw, Yi.ch) >= Ni.kParMin; });
for (var _i = 0; _i + 1 < Zi.length; _i += 2) Xi.push([Zi[_i], Zi[_i + 1]]);
Xi.forEach(function ($i) {
if ($i.length < 2) return;
var aj = mh(Ki.area, $i.length), bj = [], cj = {}, dj = [];
$i.forEach(function (fj) { dj.push(fj.id); Ri[fj.id] = 1; if (fj.ambiente && !cj[fj.ambiente]) { cj[fj.ambiente] = 1; bj.push({ id: fj.ambiente }); } });
var ej = { id: "mosaico-" + (++Si), titulo: ph($i.map(function (fj) { return oh(fj.titulo); })), tipo: "mosaico", grupo: "isometricos", pv: $i[0].pv, mosaico: true,
celulas: $i.map(function (fj, gj) { return { rect: aj.celulas[gj], tipo: fj.tipo, titulo: oh(fj.titulo), pz: fj.persp, pv: fj.pv, id: fj.id, ambiente: fj.ambiente }; }), ambientes: bj.length ? bj : undefined };
Qi[$i[0].id] = ej;
});
});
if (!Si) return Ji;
var Ti = []; Ji.forEach(function (Ui) { if (Qi[Ui.id]) Ti.push(Qi[Ui.id]); else if (!Ri[Ui.id]) Ti.push(Ui); });
Mi.push("Mosaico: " + Object.keys(Ri).length + " isométrico(s) pequeno(s) agrupados em " + Si + " folha(s) (até " + Ni.mosaicoMax + " por folha), em vez de uma folha para cada.");
return Ti;
}
function rh(Ji, Ki) {
D(Ki.celulas).forEach(function (Li, Mi) {
var Ni = {}; for (var Oi in Ji) if (Object.prototype.hasOwnProperty.call(Ji, Oi)) Ni[Oi] = Ji[Oi];
Ni.pv = Li.pv;
Wa(Ji.D, "iso", "sem", Li.rect, function () { Xg(Ni, Li.rect, Mi + 1, Li.titulo, Li.pz, Li.tipo === "esquemaIso"); }, Li.pz && Li.pz.chave);
});
return { escala: "SEM ESCALA" };
}
function sh(Ji, Ki, Li, Mi) {
if (Li && (Li.mosaico === false || Li.agrupar === false)) return Ji;
var Ni = b.auto, Oi = Ji.filter(function (Zi) { return Zi.vistas && Zi.ocupacao != null && Zi.ocupacao < Ni.ocupJunta && (Zi.grupo === "plantas" || Zi.grupo === "cortes"); });
if (Oi.length < 2) return Ji;
var Pi = [], Qi = {}; Oi.forEach(function (Zi) { var _i = Ji.indexOf(Zi); D(Zi.vistas).forEach(function ($i) { $i._pv = Zi.pv; $i._iDef = _i; Pi.push($i); }); });
var Ri = Pi.filter(function (Zi) { return Zi.tipo !== "corte"; }).concat(Pi.filter(function (Zi) { return Zi.tipo === "corte"; }));
if (ab(Ri, Ki.area, Li.agrupar).length < ab(Pi, Ki.area, Li.agrupar).length) Pi = Ri;
var Si = ab(Pi, Ki.area, Li.agrupar), Ti = Si.map(function (Zi, _i) {
var $i = Zi.itens.filter(function (cj) { return cj.tipo === "planta" || cj.tipo === "chave"; }), aj = [], bj = {};
Zi.itens.forEach(function (cj) { var dj = nh(cj._pv); if (!bj[dj]) { bj[dj] = 1; aj.push(E(cj._pv && cj._pv.nome).toUpperCase()); } });
Qi[_i] = { pavs: bj, de: Math.min.apply(null, Zi.itens.map(function (cj) { return cj._iDef; })) };
return { id: "plantas-juntas-" + (_i + 1), titulo: ($i.length ? "PLANTAS" : "CORTES") + ($i.length && Zi.itens.length > $i.length ? " E CORTES" : "") + " - " + aj.join(", "), tipo: $i.length ? "planta" : "cortes", vistas: Zi.itens, pv: Zi.itens[0]._pv, grupo: "plantas", ocupacao: Zi.ocupacao };
});
var Ui = {}, Vi = {}; Ti.forEach(function (Zi) { Ui[Zi.titulo] = (Ui[Zi.titulo] || 0) + 1; });
Ti.forEach(function (Zi) { if (Ui[Zi.titulo] > 1) { Vi[Zi.titulo] = (Vi[Zi.titulo] || 0) + 1; Zi.titulo += " (" + Vi[Zi.titulo] + "/" + Ui[Zi.titulo] + ")"; } });
var Wi = {}; Oi.forEach(function (Zi) { Wi[Zi.id] = 1; });
var Xi = [], Yi = Ti.map(function (Zi, _i) {
var $i = Qi[_i].de; Ji.forEach(function (aj, bj) { if (!Wi[aj.id] && (aj.grupo === "plantas" || aj.grupo === "cortes") && aj.vistas && Qi[_i].pavs[nh(aj.pv)]) $i = Math.max($i, bj); });
return $i;
});
Ji.forEach(function (Zi, _i) { if (!Wi[Zi.id]) Xi.push(Zi); Ti.forEach(function ($i, aj) { if (Yi[aj] === _i) Xi.push($i); }); });
Mi.push("Plantas/cortes com pouco desenho (< " + Math.round(Ni.ocupMin * 100) + " % do papel) de " + Oi.length + " folha(s) foram juntos em " + Ti.length + " folha(s).");
return Xi;
}
function th(Ji, Ki, Li) { return $f(Ji, Ki, Li).todas.length; }
function uh(Ji, Ki) {
var Li = th(Ji.rede, Ji.ix, Ki), Mi = Math.max(1, Math.floor((Ji.geo.area.w - g().K.margem * 6) / b.espacoColunaMin)), Ni = Math.ceil(Li / Mi), Oi = Math.ceil(Li / Math.max(Ni, 1)), Pi = [], Qi;
if (Ni <= 1) return [null];
for (Qi = 0; Qi < Ni; Qi++) Pi.push([Qi * Oi, Math.min(Li, (Qi + 1) * Oi)]);
return Pi;
}
function vh(Ji, Ki) {
var Li = [], Mi = g().K;
$f(Ji.rede, Ji.ix, Ji.colunas).todas.forEach(function (Pi) { if (Pi.sis !== "alimentacao") Pi.trechos.forEach(function (Qi) { Li.push(Qi.p1.y, Qi.p2.y); }); });
D(Ji.pavs).forEach(function (Pi) { Li.push(Pi.cota); });
if (!Li.length) return 0;
var Ni = Math.max(Math.max.apply(null, Li) - Math.min.apply(null, Li), 1e-6), Oi = Dc(Ji.modelo).length ? Math.min(Ki * b.bandaRes, b.bandaResMax) : 0;
return (Ki - b.titulo - 3 * Mi.margem - Oi) / Ni;
}
function wh(Ji) {
var Ki = 1e9, Li = 1e9, Mi = 0, Ni = 0; D(Ji).forEach(function (Oi) { Ki = Math.min(Ki, Oi.px); Li = Math.min(Li, Oi.py); Mi = Math.max(Mi, Oi.px + Oi.w); Ni = Math.max(Ni, Oi.py + Oi.h); });
return { x: Ki, y: Li, w: Mi - Ki, h: Ni - Li };
}
function xh(Ji, Ki, Li, Mi) {
var Ni = b.compacta, Oi = Ki.geo.area, Pi = Ki.cfg;
if (Pi && (Pi.mosaico === false || Pi.agrupar === false)) return Ji;
var Qi = -1, Ri = -1, Si = -1, Ti = 0, Ui = 0, Vi = 0;
Ji.forEach(function (wj, xj) { if (wj.tipo === "esquema") { Qi = xj; Vi++; } if (wj.tipo === "quadro") { Ri = xj; Ti++; } if (wj.tipo === "detalhes") { Si = xj; Ui++; } });
var Wi = null; if (!Vi) { var Xi = []; Ji.forEach(function (wj, xj) { if (wj.tipo === "corte-sanitario" && wj.vistas) Xi.push(xj); }); if (Xi.length === 1) { Qi = Xi[0]; Vi = 1; Wi = wh(Ji[Qi].vistas); } else if (!Xi.length && Ki.semEsquema) { Vi = 1; Wi = { w: 0, h: 0 }; } }
if (Vi !== 1 || Ti !== 1 || !Ji[Ri].pagina || !D(Li).length) return Ji;
var Yi = th(Ki.rede, Ki.ix, Ki.colunas); if (!Yi && !Wi) return Ji;
var Zi = Dc(Ki.modelo).length, _i = Math.max(Ni.esqLargMin, Yi * b.espacoColuna + Ni.esqFolga, Zi * (b.larguraCaixaEsq + 8)); if (Wi) _i = Wi.w;
var $i = Yd(Pi), aj = Wd(Oi);
var bj = $i ? A().menorLargura(Li, { w: Oi.w - _i - Ni.gapMin - 8, h: aj.h }, Ud(null)) : Pd({ geo: { area: Oi } }, Li, { area: { w: Oi.w, h: Oi.h }, nCol: 1 }); if (!bj || bj.paginas.length !== 1) return Ji;
var cj = bj.larg.total, dj = false, ej = 0;
if (Si >= 0 && Ui === 1) { var fj = Gd({ area: { x: 0, y: 0, w: Ni.detLarg, h: Oi.h } }, Ki.resultado); if (fj.folhas === 1) { ej = Ni.detLarg; dj = true; } }
function gj(wj, xj) { return xj + Ni.gapMin * (wj - 1) <= Oi.w - 8; }
if (dj && !gj(3, _i + cj + ej)) { dj = false; ej = 0; }
if (!gj(2, _i + cj)) return Ji;
var hj = null;
if (!dj && Si >= 0 && Ui === 1) {
var ij = Math.max(_i, Ni.detLarg), jj = 1;
if (Wi && !Wi.w) jj = 9; if (gj(2, ij + cj)) for (var kj = jj; kj <= 2 && !hj; kj++) {
var lj = b.titulo + kj * 120 + 4, mj = Gd({ area: { x: 0, y: 0, w: ij, h: lj } }, Ki.resultado);
if (mj.folhas === 1 && (Wi ? Oi.h - lj - Ni.gapMin >= Wi.h : Oi.h - lj - Ni.gapMin >= Ni.esqAltMin && vh(Ki, Oi.h - lj - Ni.gapMin) >= Ni.esqKvMin)) hj = { w: ij, hD: lj };
}
}
if (hj) { _i = hj.w; dj = true; }
if (!dj && Si >= 0 && Ui === 1) { var nj = Ni.detLarg * 2; if (Gd({ area: { x: 0, y: 0, w: nj, h: Oi.h } }, Ki.resultado).folhas === 1 && gj(3, _i + cj + nj)) { ej = nj; dj = true; } }
if (Wi && !Wi.w && !dj) return Ji;
var oj = dj && !hj ? (Wi && !Wi.w ? 2 : 3) : 2, pj = _i + cj + (hj ? 0 : ej), qj = Math.min(Ni.gapMax, (Oi.w - pj) / (oj + 1)), rj = Oi.x + (Oi.w - (pj + qj * (oj - 1))) / 2, sj = [];
if (hj) { sj.push({ tipo: "esquema", x: rj, w: _i, y: Oi.y, h: Oi.h - hj.hD - Ni.gapMin }, { tipo: "detalhes", x: rj, w: _i, y: Oi.y + Oi.h - hj.hD, h: hj.hD }); rj += _i + qj; sj.push({ tipo: "quadro", x: rj, w: cj }); }
else [["esquema", _i], ["quadro", cj], ["detalhes", ej]].forEach(function (wj) { if (!wj[1]) return; sj.push({ tipo: wj[0], x: rj, w: wj[1] }); rj += wj[1] + qj; });
var tj = Ji[Ri], uj = { id: "esquema-quadro", titulo: "ESQUEMA VERTICAL E QUADRO DE MATERIAIS" + (dj ? " E DETALHES TÍPICOS" : ""), tipo: "esqquadro", grupo: "esquema", regioes: sj, lq: Li, pagina: $i ? bj.paginas[0] : tj.pagina, cartoes: $i ? bj : null, linha: bj.linha, larg: bj.larg };
if (Wi && !Wi.w) { uj.id = "quadro-detalhes"; uj.titulo = "QUADRO DE MATERIAIS E DETALHES TÍPICOS"; }
else if (Wi) { uj.id = "corte-quadro"; uj.titulo = Ji[Qi].titulo + (dj ? ", QUADRO DE MATERIAIS E DETALHES TÍPICOS" : " E QUADRO DE MATERIAIS"); sj.forEach(function (wj) { if (wj.tipo === "esquema") { wj.tipo = "vistas"; wj.itens = Ji[Qi].vistas; } }); }
var vj = []; Ji.forEach(function (wj, xj) { if (xj === (Qi < 0 ? Ri : Qi)) vj.push(uj); else if (xj === Ri || (dj && xj === Si)) return; else vj.push(wj); });
Mi.push((Wi ? (Wi.w ? "Corte esquemático, quadro" : "Quadro") : "Esquema vertical, quadro") + " de materiais" + (dj ? " e detalhes típicos" : "") + " na mesma folha (cada um sozinho ocupava pouco).");
return vj;
}
function yh(Ji, Ki) { return b.titulo + 2 + Ki.fim + A().K.minNota + 3 * Ji.letra * 1.35 + b.blocoEntre; }
function zh(Ji, Ki, Li) {
var Mi = null, Ni; for (Ni = 0; Ni < Ji.length; Ni++) if (Ji[Ni].tipo === "quadro") Mi = Ji[Ni];
if (!Mi || !Mi.cartoes || !Mi.pagina) return false;
var Oi = yh(Mi.cartoes, Mi.pagina);
var Pi = i().encaixePontos(Ki, Li.area.w, Li.area.h - Oi, b.titulo, j()); if (!Pi) return false;
Mi.pontos = Ki; Mi.pontosY = Oi; Mi.pontosCols = Pi.cols; Mi.tituloQuadro = Mi.titulo; Mi.titulo += " E DE PRESSÕES";
Mi.pontosCresce = Li.area.h - Oi - Pi.h > b.enche.sobraCresce * Li.area.h;
return true;
}
function Ah(Ji, Ki, Li) {
var Mi = Ji.filter(function (Oi) { return Oi.tipo === "esquema"; });
if (!Mi.length) {
return Ji.some(function (Oi) {
if (Oi.tipo !== "corte-sanitario" || !Oi.vistas) return false; var Pi = wh(Oi.vistas), Qi = i().encaixePontos(Ki, Li.area.w, Li.area.h - Pi.h - b.blocoEntre * 2, b.titulo, j()); if (!Qi) return false;
Oi.pontos = Ki; Oi.pontosY = Li.area.h - Qi.h; Oi.pontosCols = Qi.cols; Oi.titulo += " E QUADRO DE PRESSÕES"; var Ri = (Oi.pontosY - b.blocoEntre - Pi.h) / 2 - Pi.y; Oi.vistas.forEach(function (Si) { Si.py += Ri; }); return true;
});
}
if (Mi.length !== 1) return false;
var Ni = i().encaixePontos(Ki, Li.area.w, Li.area.h * b.pontosNoEsquema, b.titulo, j()); if (!Ni) return false;
Mi[0].pontos = Ki; Mi[0].pontosY = Li.area.h - Ni.h; Mi[0].pontosCols = Ni.cols; Mi[0].titulo += " E QUADRO DE PRESSÕES";
return true;
}
function Bh(Ji, Ki, Li) {
var Mi = {}, Ni; for (Ni in Ji) if (Object.prototype.hasOwnProperty.call(Ji, Ni)) Mi[Ni] = Ji[Ni];
Mi.geo = { area: Ki }; for (Ni in Ji.geo) if (Ni !== "area" && Object.prototype.hasOwnProperty.call(Ji.geo, Ni)) Mi.geo[Ni] = Ji.geo[Ni];
for (Ni in Li) if (Object.prototype.hasOwnProperty.call(Li, Ni)) Mi[Ni] = Li[Ni];
return Mi;
}
function Ch(Ji, Ki) {
var Li = Ji.geo.area;
var Mi = Ji.D._escMaxW, Ni = null;
D(Ki.regioes).forEach(function (Oi) {
var Pi = { x: Oi.x, y: Oi.y != null ? Oi.y : Li.y, w: Oi.w, h: Oi.h != null ? Oi.h : Li.h };
Ji.D._escMaxW = Oi.w - 6;
if (Oi.tipo === "esquema") bg(Bh(Ji, Pi, { tituloEsq: "ESQUEMA VERTICAL" }));
else if (Oi.tipo === "vistas") { var Qi = wh(Oi.itens), Ri = Bh(Ji, { x: Pi.x - Qi.x, y: Pi.y - Qi.y + Math.max(0, (Pi.h - Qi.h) / 2), w: Pi.w, h: Pi.h }, { vistas: Oi.itens }); Ni = bb(Ri).escala; }
else if (Oi.tipo === "quadro") Zd(Bh(Ji, Pi, { titulo: "QUADRO DE MATERIAIS", quadroPagina: Ki.pagina, quadroCartoes: Ki.cartoes || null, quadroNCol: 1, quadroLinha: Ki.linha, quadroLarg: Ki.larg, quadroEsq: true, quadroSub: "Quantidades do modelo (tubo em m, peças em un)" }));
else if (Oi.tipo === "detalhes") Hd(Bh(Ji, Pi, { titulo: "DETALHES TÍPICOS", parte: 0, cabecalho: true }));
});
Ji.D._escMaxW = Mi;
return { escala: Ni ? "INDICADA" : "SEM ESCALA" };
}
function Dh(Ji) {
var Ki = {}, Li = {};
function Mi(Ni, Oi) { var Pi = D(Ni.ambientes)[Oi]; return E(Pi && Pi.id) + "|" + E(Ni.pv && Ni.pv.nome); }
D(Ji).forEach(function (Ni) { D(Ni.grupos).forEach(function (Oi, Pi) { if (Oi) (Li[Mi(Ni, Pi)] = Li[Mi(Ni, Pi)] || {})[Oi] = 1; }); });
D(Ji).forEach(function (Ni) {
D(Ni.paredes).forEach(function (Oi, Pi) { D(Oi && Oi.phs).forEach(function (Qi) { var Ri = D(Ni.grupos)[Pi], Si; if (Qi.recorteChamada || !Ri) return; Si = bc(Qi); Ki[Si] = Ki[Si] || { _folhas: Li[Mi(Ni, Pi)] }; Ki[Si][Ri] = 1; }); });
});
return Ki;
}
function Eh(Ji, Ki, Li) {
var Mi = d("HidCaderno", "./hidcaderno.js"), Ni = [], Oi = {}, Pi;
if (!Mi) { Ji.avisos.push("O motor do isométrico por ambiente (js/hidcaderno.js) não carregou: folhas de ambiente não geradas."); return Ni; }
D(Ki).forEach(function (Si) {
var Ti = [];
Mi.ambientesDoModelo(Ji, Si).forEach(function (Xi) {
var Yi = []; try { Yi = Mi.gruposDoAmbiente(Ji, Xi, Si); } catch (Zi) { Yi = []; }
if (!Yi.length) Ti.push({ am: Xi, g: null }); else Yi.forEach(function (Zi) {
if (!kc(Xi, _b[Zi.id] || [Zi.id])) return;
Ti.push({ am: Xi, g: Zi.id, gn: Zi.nome });
});
});
var Ui = [], Vi = [];
Ti.forEach(function (Xi) { if (!Li.faixa) Ui.push([Xi]); else if (Xi.g === "esgoto") { var Yi = null; Ui.forEach(function (Zi) { if (!Yi && Zi.length === 1 && Zi[0].am === Xi.am && Zi[0].g === "agua") Yi = Zi; }); if (Yi) Yi.push(Xi); else Vi.push(Xi); } else Ui.push([Xi]); });
for (var Wi = 0; Wi < Vi.length; Wi += 2) Ui.push(Vi.slice(Wi, Wi + 2));
Ti.forEach(function (Xi) { if (Xi.g !== "agua" || Xi.am.semRede) return; Ji.salasAgua = Ji.salasAgua || {}; (Ji.salasAgua[Si.cota] = Ji.salasAgua[Si.cota] || []).push(Xi.am); });
Ti.forEach(function (Xi) { if ((Xi.g !== "esgoto" && Xi.g !== "pluvial") || Xi.am.semRede) return; var Yi = Xi.g + "|" + Si.cota; Ji.cfSalas = Ji.cfSalas || {}; (Ji.cfSalas[Yi] = Ji.cfSalas[Yi] || []).push(Xi.am); });
Ui.forEach(function (Xi, Yi) {
var Zi = Ui.slice(0, Yi).reduce(function (_i, $i) { return _i + $i.length; }, 0);
Ni.push({ id: "ambientes-" + (Yi + 1), titulo: "ISOMÉTRICO POR AMBIENTE - " + (Xi.length > 1 && Xi.every(function (_i) { return _i.am === Xi[0].am; }) ? Xi[0].am.nome + " (" + Xi.map(function (_i) { return _i.gn; }).join(" E ") + ")" : Xi.map(function (_i) { return _i.am.nome + (_i.gn ? " (" + _i.gn + ")" : ""); }).join(" E ")) + (Ki.length > 1 ? " - " + Si.nome.toUpperCase() : ""), tipo: "ambientes", ambientes: Xi.map(function (_i) { return _i.am; }), grupos: Xi.map(function (_i) { return _i.g; }), nomesGrupo: Xi.map(function (_i) { return _i.gn; }), pv: Si, numeros: Xi.map(function (_i, $i) { return I(Zi + $i + 1); }), grupo: "ambientes" });
});
});
for (Pi in Ji) if (Object.prototype.hasOwnProperty.call(Ji, Pi)) Oi[Pi] = Ji[Pi];
Oi.avisos = []; Oi.prims = []; Oi.r = Li.r; Oi.colunas = Li.colunas; Oi.D = gb(new Ji.AP.Desenho(Z(), [])); Oi.D._kFolha = S(Li.geo);
function Qi(Si, Ti) {
if (Li.faixa && !Ti) Si.rectColuna = Fh(Li.geo, Si, Li.r, Li.prefixo, Li.qr);
try { Si.paredes = Mi.paredesDaFolha(Oi, Si); } catch (Ui) { Si.paredes = null; Ji.avisos.push("Elevações na folha de " + Si.titulo + ": " + (Ui && Ui.message || Ui) + " (saíram junto das plantas)."); }
}
var Ri = [];
Ni.forEach(function (Si, Ti) {
var Ui = Ti === 0 && !!Li.primeira, Vi; Qi(Si, Ui);
if (Li.faixa && Si.ambientes.length === 2 && Si.escalaPior > Mi.K.denAlvo) {
Vi = Si.ambientes.map(function (Wi, Xi) {
var Yi = { id: Si.id + "-" + Si.grupos[Xi], titulo: "ISOMÉTRICO POR AMBIENTE - " + Wi.nome + (Si.nomesGrupo[Xi] ? " (" + Si.nomesGrupo[Xi] + ")" : "") + (Ki.length > 1 ? " - " + Si.pv.nome.toUpperCase() : ""),
tipo: "ambientes", ambientes: [Wi], grupos: [Si.grupos[Xi]], nomesGrupo: [Si.nomesGrupo[Xi]], pv: Si.pv, numeros: [Si.numeros[Xi]], grupo: "ambientes" };
Qi(Yi, Ui && Xi === 0); return Yi;
});
if (Vi.every(function (Wi) { return Wi.paredes && Wi.escalaPior < Si.escalaPior; })) { Vi.forEach(function (Wi) { Ri.push(Wi); }); return; }
}
Ri.push(Si);
});
return Ri;
}
function Fh(Ji, Ki, Li, Mi, Ni) { var Oi = Mi + "-00", Pi = Ug(Ji, { folhaRef: Oi, folhaNotas: Oi + " ", folhaDef: Ki, r: Li, qr: Ni }); return Pi && Pi.h > 0 ? Pi : null; }
function Gh(Ji) { var Ki = null; Object.keys(_b).forEach(function (Li) { if (_b[Li].indexOf(Ji) >= 0) Ki = Li; }); return Ki; }
function Hh(Ji, Ki) {
var Li = Ji[bc(Ki)], Mi = {};
if (!Li) return false;
D(Ki.pts).forEach(function (Ni) { Mi[Gh(Ni.sistema)] = 1; });
return D(Ki.trs).every(function (Ni) { var Oi = Gh(Ni.sistema); return Li[Oi] || (!Mi[Oi] && !!Li._folhas && !!Li._folhas[Oi]); });
}
function Ih(Ji, Ki, Li) {
var Mi = g(), Ni = { defs: [], desenhos: [], curtos: 0, avisos: [] }, Oi = [], Pi = [], Qi = {}, Ri = D(Ji.rede.trechos), Si = b.geralIso, Ti = d("HidCaderno", "./hidcaderno.js"), Ui = Ti ? Ti.K.detalhe.cortaY : 0;
function Vi(bj) { return Ri.some(function (cj) { return cj.sistema === bj; }); }
var Wi = D(Li.sistemas).filter(function (bj) { return (bj === "agua_fria" || bj === "agua_quente") && Vi(bj); });
if (Wi.length) Oi.push({ id: "iso-geral-agua", nome: Wi.map(function (bj) { return M[bj]; }).join(" E "), sistemas: Wi });
if (D(Li.sistemas).indexOf("esgoto") >= 0 && Vi("esgoto")) Oi.push({ id: "iso-geral-esgoto", nome: "ESGOTO" + (Vi("ventilacao") ? " E VENTILAÇÃO" : ""), sistemas: ["esgoto", "ventilacao"] });
if (!Oi.length) return Ni;
D(Li.cadAmbs).forEach(function (bj) {
var cj = bj.am, dj = E(cj.id) + "|" + nh(bj.pv), ej = Qi[dj];
if (!ej) { ej = Qi[dj] = { id: cj.id, nome: cj.nome, x0: cj.x0, x1: cj.x1, z0: cj.z0, z1: cj.z1, piso: bj.pv.cota, base: bj.pv.base, topo: Math.min(bj.pv.sup, bj.pv.cota + Ui), pts: cj.arq && cj.arq.pts, sistemas: [] }; Pi.push(ej); }
D(_b[bj.g]).forEach(function (fj) { if (ej.sistemas.indexOf(fj) < 0) ej.sistemas.push(fj); });
});
D(Li.soltos).forEach(function (bj) {
var cj = D(Li.feitos).filter(function (ej) { return E(ej.grupo).toUpperCase() === E(bj.nome || bj.id).toUpperCase(); }), dj = Ob(Ji.modelo && Ji.modelo.estado, bj, Ji.pavs);
if (cj.length && dj) Pi.push({ id: bj.id, nome: bj.nome || bj.id, x0: bj.x0, x1: bj.x1, z0: bj.z0, z1: bj.z1, piso: dj.cota, base: dj.base, topo: dj.sup, sistemas: cj.map(function (ej) { return ej.sistema; }) });
});
var Xi = [];
if (Ba() && !(Ji.cfg && Ji.cfg.fundoArq === false)) D(Ji.pavs).forEach(function (bj) {
var cj = null; try { cj = tb(Ji, bj); } catch (ej) { cj = null; } if (!cj || !cj.edif.length) return;
if (!Ri.some(function (ej) { var fj = (ej.p1.y + ej.p2.y) / 2; return D(Li.sistemas).indexOf(ej.sistema) >= 0 && fj >= (bj.base != null ? bj.base : bj.cota - 1) && fj < (bj.sup != null ? bj.sup : bj.topo); })) return;
var dj = Ca(Ba().poligonos(cj.edif, cj.pilares, cj.vaos).polys, null).concat(Ba().riscosDosVaos(cj.vaos, cj.edif));
Xi.push({ piso: bj.cota, linhas: dj, ambientes: D(cj.ambientes).filter(function (ej) { return isFinite(ej.cx) && isFinite(ej.cz); }).map(function (ej) { return { nome: ej.nome, x: ej.cx, z: ej.cz }; }) });
});
function Yi(bj, cj) {
return D(Mi.gerar(Ki, Ji.modelo, { geral: bj, planta: Xi, cobertos: Pi, reservatorios: Dc(Ji.modelo), medidores: Xc(Ji.modelo), pavimentos: Ji.pavs, nomeAparelho: Ji.nomeAp, nomePeca: function (dj) { return Gb(Ji.rede, dj, true); }, colunaMinima_m: Li.colunaMinima_m, area: cj }).desenhos);
}
Ni.refaz = function (bj, cj) { var dj = Oi.filter(function (ej) { return ej.id === bj; })[0]; return dj ? Yi([dj], Li.areaCel({ cw: cj.w, ch: cj.h }))[0] : null; };
var Zi = Yi(Oi, Li.area).filter(function (bj) { if (bj.foraM >= b.compacta.foraAmbMinM) return true; Ni.curtos++; return false; });
if (Li.juntar && Zi.length > 1) {
var _i = null, $i = Zi.map(function (bj) { return Oi.filter(function (cj) { return cj.id === bj.id; })[0]; }), aj = [$g(Ji.geo.area, Zi.length), Mh(Ji.geo.area, Zi.length)];
if (Zi.length === 2) Si.fatias.forEach(function (bj) { aj.push(Lh(Ji.geo.area, bj)); });
aj.forEach(function (bj) {
var cj = $i.map(function (gj, hj) { return Yi([gj], Li.areaCel({ cw: bj.celulas[hj].w, ch: bj.celulas[hj].h }))[0]; }), dj = cj.map(function (gj) { return gj && gj.coube ? gj.mmPorM : 0; }), ej = Math.min.apply(null, dj), fj = dj.reduce(function (gj, hj) { return gj + hj; }, 0);
if (ej >= Si.kJunto && (!_i || ej > _i.k || (ej === _i.k && fj > _i.soma))) _i = { k: ej, soma: fj, g: bj, ds: cj };
});
if (_i) {
Ni.desenhos = _i.ds;
Ni.defs.push({ id: "iso-geral", titulo: "ISOMÉTRICO GERAL - " + _i.ds.map(function (bj) { return bj.titulo.replace(/^ISOMÉTRICO GERAL - /, ""); }).join("; "), tipo: "isolinha", grupo: "isometricos", itens: _i.ds.map(function (bj, cj) { return { rect: _i.g.celulas[cj], iso: bj, titulo: bj.titulo }; }) });
return Ni;
}
}
Zi.forEach(function (bj) { Ni.desenhos.push(bj); Ni.defs.push({ id: bj.id, titulo: bj.titulo, tipo: "iso", iso: bj, grupo: "isometricos" }); });
return Ni;
}
function Jh(Ji, Ki) {
var Li = b.compacta, Mi = b.geralIso, Ni = Ki.geo.area, Oi = b.auto.gap, Pi = Ji.filter(function (dj) { return dj.tipo === "esquema"; });
var Qi = Ji.filter(function (dj) { return (dj.tipo === "iso" && dj.iso && dj.iso.geral) || (dj.tipo === "isolinha" && D(dj.itens).every(function (ej) { return ej.iso && ej.iso.geral; })); });
var Ri = !Pi.length && !!Ki.semEsquema;
if (!Ki.refaz || !Ki.faixa || (!Ri && Pi.length !== 1) || (Pi[0] && Pi[0].pontos) || !Qi.length || Ji.indexOf(Qi[0]) === 0) return Ji;
var Si = []; Qi.forEach(function (dj) { if (dj.tipo === "iso") Si.push({ id: dj.iso.id, titulo: dj.titulo }); else dj.itens.forEach(function (ej) { Si.push({ id: ej.iso.id, titulo: ej.titulo }); }); });
if (Si.length > 2 || (Ri && Si.length < 2)) return Ji;
var Ti = th(Ki.cx.rede, Ki.cx.ix, Ki.cx.colunas), Ui = Math.max(Li.esqLargMin, Ti * b.espacoColuna + Li.esqFolga, Dc(Ki.cx.modelo).length * (b.larguraCaixaEsq + 8)), Vi = null;
function Wi(dj) { return dj.w >= Ui - 0.5 && dj.h >= Li.esqAltMin && vh(Ki.cx, dj.h) >= Li.esqKvMin; }
function Xi(dj, ej) {
if ((dj && !Wi(dj)) || ej.length !== Si.length) return;
var fj = Si.map(function (jj, kj) { return ej[kj].w > 0 ? Ki.refaz(jj.id, ej[kj]) : null; }), gj = fj.map(function (jj) { return jj && jj.coube ? jj.mmPorM : 0; }), hj = Math.min.apply(null, gj), ij = gj.reduce(function (jj, kj) { return jj + kj; }, 0);
if (hj >= Mi.kJunto && (!Vi || hj > Vi.k || (hj === Vi.k && ij > Vi.soma))) Vi = { k: hj, soma: ij, esq: dj, cels: ej, ds: fj };
}
var Yi = { x: Ni.x + Ni.w - Ui, y: Ni.y, w: Ui, h: Ni.h }, Zi = { x: Ni.x, y: Ni.y, w: Ni.w - Ui - Oi, h: Ni.h }, _i = { x: Ni.x, y: Ni.y, w: Ni.w, h: Ni.h };
if (Ri) {
Xi(null, [_i, Ki.faixa]); Xi(null, [Ki.faixa, _i]);
[$g(Ni, 2), Mh(Ni, 2)].concat(Mi.fatias.map(function (dj) { return Lh(Ni, dj); })).forEach(function (dj) { Xi(null, dj.celulas); });
} else if (Si.length === 1) { Xi(Ki.faixa, [_i]); Xi(Yi, [Zi]); }
else {
Xi(Yi, [Zi, Ki.faixa]); Xi(Yi, [Ki.faixa, Zi]);
[$g(Ni, 2), Mh(Ni, 2)].concat(Mi.fatias.map(function (dj) { return Lh(Ni, dj); })).forEach(function (dj) { Xi(Ki.faixa, dj.celulas); });
}
if (!Vi) return Ji;
var $i = (Vi.esq && Vi.esq === Ki.faixa) || Vi.cels.indexOf(Ki.faixa) >= 0, aj = Qi[0];
var bj = { id: "iso-geral", titulo: (Si.length > 1 ? "ISOMÉTRICOS GERAIS" : Si[0].titulo) + (Ri ? "" : " E ESQUEMA VERTICAL"), tipo: "isolinha", grupo: "isometricos", itens: Si.map(function (dj, ej) { return { rect: Vi.cels[ej], iso: Vi.ds[ej], titulo: dj.titulo }; }).concat(Ri ? [] : [{ rect: Vi.esq, esquema: true, titulo: "ESQUEMA VERTICAL" }]).sort(function (dj, ej) { return dj.rect.x - ej.rect.x || dj.rect.y - ej.rect.y; }) };
if ($i) { bj.usaColuna = true; bj.rectColuna = Ki.faixa; }
Ki.avisos.push((Ri ? "Isométricos gerais" : "Isométrico geral e esquema vertical") + " na mesma folha: " + (Qi.length + Pi.length - 1) + " folha(s) a menos.");
var cj = Qi.slice(1).concat(Pi);
return Ji.filter(function (dj) { return cj.indexOf(dj) < 0; }).map(function (dj) { return dj === aj ? bj : dj; });
}
function Kh(Ji, Ki) {
var Li = [], Mi = [], Ni = b.geralIso, Oi = Ji.filter(function (Ri, Si) { return Si > 0 && Ri.vistas && !Ri.geo && !Ri.usaColuna && /^(corte-sanitario|reservatorio)$/.test(Ri.tipo); });
Ji.forEach(function (Ri) {
if (Ri.tipo === "iso" && Ri.iso && Ri.iso.geral) { Li.push({ id: Ri.iso.id, titulo: Ri.titulo, sis: Ri.iso.sistema }); Mi.push(Ri); }
else if (Ri.tipo === "isolinha" && D(Ri.itens).length && Ri.itens.every(function (Si) { return Si.iso && Si.iso.geral; })) { Ri.itens.forEach(function (Si) { Li.push({ id: Si.iso.id, titulo: Si.titulo, sis: Si.iso.sistema }); }); Mi.push(Ri); }
});
if (!Ki.refaz || !Ki.faixa || !Li.length || Li.length > Oi.length || Ji.indexOf(Mi[0]) === 0) return Ji;
Li.sort(function (Ri, Si) { return (/^agua/.test(E(Ri.sis)) ? 0 : 1) - (/^agua/.test(E(Si.sis)) ? 0 : 1); });
var Pi = Oi.slice(), Qi = Li.map(function (Ri) { var Si = /^agua/.test(E(Ri.sis)), Ti = Pi.filter(function (Vi) { return (Vi.tipo === "reservatorio") === Si; })[0] || Pi[0]; Pi.splice(Pi.indexOf(Ti), 1); var Ui = Ki.refaz(Ri.id, Ki.faixa); return { q: Ri, h: Ti, d: Ui && Ui.coube && Ui.mmPorM >= Ni.kJunto ? Ui : null }; });
if (Qi.some(function (Ri) { return !Ri.d; })) return Ji;
Qi.forEach(function (Ri) { Ri.h.isoFaixa = { rect: Ki.faixa, iso: Ri.d, titulo: Ri.q.titulo }; Ri.h.usaColuna = true; Ri.h.rectColuna = Ki.faixa; Ri.h.titulo += " E " + Ri.q.titulo.replace(/ - /, " DE "); });
Ki.avisos.push("Isométrico geral na faixa da folha do corte e do reservatório: " + Mi.length + " folha(s) a menos.");
return Ji.filter(function (Ri) { return Mi.indexOf(Ri) < 0; });
}
function Lh(Ji, Ki) {
var Li = b.auto.gap, Mi = Ji.h - b.titulo, Ni = (Ji.w - Li) * Ki;
return { celulas: [{ x: Ji.x, y: Ji.y + b.titulo, w: Ni, h: Mi }, { x: Ji.x + Ni + Li, y: Ji.y + b.titulo, w: Ji.w - Li - Ni, h: Mi }] };
}
function Mh(Ji, Ki) {
var Li = b.auto.gap, Mi = (Ji.h - b.titulo - (Ki - 1) * Li) / Ki, Ni = [], Oi;
for (Oi = 0; Oi < Ki; Oi++) Ni.push({ x: Ji.x, y: Ji.y + b.titulo + Oi * (Mi + Li), w: Ji.w, h: Mi });
return { celulas: Ni, cw: Ji.w, ch: Mi };
}
function Nh(Ji, Ki, Li, Mi, Ni, Oi) {
var Pi = -1, Qi = 0; Ji.forEach(function (Si, Ti) { if (Si.tipo === "detalhes") { Pi = Ti; Qi++; } });
var Ri = false;
Ji.forEach(function (Si, Ti) {
if (Si.tipo === "ambientes") { if (Ti === 0) Si.rectColuna = null; return; }
if (Ti === 0 || Si.geo) return;
var Ui = Fh(Ki, Si, Li, Mi, Ni); if (!Ui) return;
if (Si.tipo !== "perspectiva" && Si.tipo !== "mosaico") return;
if (Pi >= 0 && Qi === 1 && !Ri && Gd({ area: Ui }, Li).folhas === 1) { Si.rectColuna = Ui; Si.usaColuna = true; Si.detalhesNaColuna = true; Ri = true; return; }
if (Si.tipo === "mosaico" && Si.celulas.length > 1) {
var Vi = mh(Ki.area, Si.celulas.length - 1), Wi = Si.celulas.map(function (Yi, Zi) { return { ce: Yi, k: Zi, e: lh(Yi.pz, Ui.w, Ui.h) }; }).sort(function (Yi, Zi) { return Zi.e - Yi.e || Yi.k - Zi.k; });
if (Wi[0].e < b.auto.kCelulaMin) return;
var Xi = 0; Si.celulas.forEach(function (Yi) { Yi.rect = Yi === Wi[0].ce ? Ui : Vi.celulas[Xi++]; });
Si.rectColuna = Ui; Si.usaColuna = true;
}
});
if (Ri) { Oi.push("Detalhes típicos ao lado do isométrico, acima do carimbo: uma folha a menos."); return Ji.filter(function (Si, Ti) { return Ti !== Pi; }); }
return Ji;
}
function Oh(Ji, Ki) {
var Li = {}, Mi = [];
Ji.forEach(function (Ni) {
var Oi = D(Ni.ambientes).map(function (Qi) { return E(Qi && (Qi.id || Qi.nome)); }).concat(Ni.ambiente ? [E(Ni.ambiente)] : []);
if (!Oi.length || Ni.mosaico) { Mi.push(Ni); return; }
var Pi = [Ni.tipo, Ni.grupo, Oi.sort().join("+"), D(Ni.grupos).join("+"), nh(Ni.pv), D(Ni.sis).join("+"), E(Ni.titulo)].join("|");
if (Li[Pi]) { Ki.push("Folha duplicada tirada: " + Ni.titulo + " (já existe)."); return; }
Li[Pi] = 1; Mi.push(Ni);
});
return Mi;
}
var Ph = { planta: 1, cortes: 1, perspectiva: 1, esquemaIso: 1, mosaico: 1, ambientes: 1, incendio: 1, isoprancha: 1, esqquadro: 1 };
function Qh(Ji) { var Ki = [], Li = /<text[^>]*>([^<]*)<\/text>/g, Mi; while ((Mi = Li.exec(Ji))) Ki.push(qe(Mi[1])); return Ki; }
function Rh(Ji, Ki) {
if (!Ki || !Ki.b || !Ki.pv || !Ki.trs || !Ki.trs.length) return null;
if (Ki.auto && Ki.auto.pontos && Ki.auto.pontos[Ki.vista] != null && Ki.auto.vista === Ki.vista) return Ki.auto.oculto;
if (Ki._oculto != null) return Ki._oculto;
try { Ki._oculto = Qe(Ji, { x0: Ki.b.x0, x1: Ki.b.x1, z0: Ki.b.z0, z1: Ki.b.z1 }, Ki.pv, Ki.vista, Ki.trs).oculto; return Ki._oculto; } catch (Li) { return null; }
}
function Sh(Ji, Ki, Li, Mi) {
var Ni = b.auto, Oi = [], Pi = Ji.tipo, Qi = { problemas: Oi, ocupacao: null, oculto: null };
var Ri = Qh(Ki);
if (Ri.some(function (Xi) { return /^\s*\d+,\d{1,2} m\s*$|^\s*,\d\d m\s*$/.test(Xi); })) Oi.push({ codigo: "BALAO_UI", texto: "balão de cota da tela impresso na folha", marca: true });
if (Ri.some(function (Xi) { return Yb.test(Xi); }) || ((Pi === "quadro" || Pi === "esqquadro") && Mi.pecaProibida)) Oi.push({ codigo: "PECA_FORA_CATALOGO", texto: "peça fora do catálogo (tê de redução no esgoto: é junção 45° do catálogo)", marca: true });
if (Ph[Pi]) {
var Si = jh(Ki, Li.area); Qi.ocupacao = Si;
if (Si < Ni.ocupVazia) Oi.push({ codigo: "QUASE_VAZIA", texto: "folha quase vazia (" + Math.round(Si * 100) + " % do papel)", marca: true });
else if (Si < Ni.ocupMin) Oi.push({ codigo: "BAIXA_OCUPACAO", texto: "pouco desenho (" + Math.round(Si * 100) + " % do papel) e sem outra folha para juntar", marca: false });
}
var Ti = Pi === "mosaico" ? D(Ji.celulas).map(function (Xi) { return Xi.pz; }) : (Ji.persp ? [Ji.persp] : []), Ui = [], Vi = 0, Wi = 0;
Ti.forEach(function (Xi) {
var Yi = Rh(Mi.c0, Xi); if (Yi == null) return; Vi += Yi; Wi++; Ui.push(Yi);
if (Yi > Ni.ocultoMax) Oi.push({ codigo: "ISO_OCULTO", texto: "isométrico com " + Math.round(Yi * 100) + " % do tubo oculto (limite " + Math.round(Ni.ocultoMax * 100) + " %)", marca: true });
var Zi = Mi.casa; if (Zi && Xi.b && !(Ji.geral)) {
var _i = (Xi.b.x1 - Xi.b.x0) * (Xi.b.z1 - Xi.b.z0), $i = Math.max(1e-6, (Zi.x1 - Zi.x0) * (Zi.z1 - Zi.z0));
if (Mi.nAmb > 1 && _i / $i > Ni.recorteCasaMax && !/FORA DOS AMBIENTES|GERAL/i.test(E(Ji.titulo))) Oi.push({ codigo: "RECORTE_CASA", texto: "recorte do isométrico pega a casa inteira (" + Math.round(_i / $i * 100) + " % da planta)", marca: true });
}
});
if (Wi) Qi.oculto = Vi / Wi;
return Qi;
}
function Th(Ji) { var Ki = b.enche.escalas; for (var Li = 0; Li < Ki.length; Li++) if (Ki[Li] < Ji) return Ki[Li]; return null; }
function Uh(Ji, Ki) { return Ji.pontos ? { x: Ki.x, y: Ki.y, w: Ki.w, h: Ji.pontosY - b.blocoEntre } : Ki; }
function Vh(Ji, Ki) {
var Li = [null, function (Ri, Si) { return Si.h - Ri.h || Si.w - Ri.w; }, function (Ri, Si) { return Si.w - Ri.w || Si.h - Ri.h; }], Mi = null;
for (var Ni = 0; Ni < Li.length; Ni++) {
var Oi = yf(Ji), Pi = ab(Li[Ni] ? Oi.slice().sort(Li[Ni]) : Oi, Ki, true);
if (Pi.length !== 1) continue;
var Qi = { itens: Oi, ocupacao: Pi[0].ocupacao };
if (!Oi.some(function (Ri) { return Ri.linha === "livre"; })) return Qi;
Mi = Mi || Qi;
}
return Mi;
}
function Wh(Ji, Ki) {
if (Ji.some(function (Ui) { return Ui.linha === "livre"; })) return;
var Li = {}, Mi = [], Ni = b.entreVistas, Oi = b.enche;
Ji.forEach(function (Ui) { var Vi = String(Ui.linha); if (!Li[Vi]) { Li[Vi] = []; Mi.push(Vi); } Li[Vi].push(Ui); });
Mi.sort(function (Ui, Vi) { return +Ui - +Vi; });
var Pi = Mi.map(function (Ui) { return Math.max.apply(null, Li[Ui].map(function (Vi) { return Vi.h; })); }), Qi = Pi.reduce(function (Ui, Vi) { return Ui + Vi; }, 0), Ri = Mi.length;
var Si = Math.max(Ni, Math.min(Oi.vaoMax, (Ki.h - Qi) / (Ri + 1))), Ti = Math.max(0, (Ki.h - Qi - Si * (Ri - 1)) / 2);
Mi.forEach(function (Ui, Vi) {
var Wi = Li[Ui].slice().sort(function (_i, $i) { return _i.px - $i.px; }), Xi = Wi.reduce(function (_i, $i) { return _i + $i.w; }, 0), Yi = Math.max(Ni, Math.min(Oi.vaoMax, (Ki.w - Xi) / (Wi.length + 1))), Zi = Math.max(0, (Ki.w - Xi - Yi * (Wi.length - 1)) / 2);
Wi.forEach(function (_i) { _i.px = Zi; _i.py = Ti; _i.linha = Ti; Zi += _i.w + Yi; });
Ti += Pi[Vi] + Si;
});
}
function Xh(Ji) {
var Ki = {}, Li = /<text[^>]*>([^<]*)<\/text>/g, Mi = Ji.s.join(""), Ni;
while ((Ni = Li.exec(Mi))) Ni[1].replace(/1\s*:\s*\d+/g, "").split(/\s+/).forEach(function (Oi) { if (Oi && !/^(\d+,\d+|\/|Proj\.|Projeto:)$/.test(Oi)) Ki["$" + Oi] = (Ki["$" + Oi] || 0) + 1; });
return Ki;
}
function Yh(Ji, Ki, Li) { var Mi = Xh(Ji), Ni = Xh(Ki), Oi; for (Oi in Ni) if ((Mi[Oi] || 0) < (Li && Li.test(Oi) && Mi[Oi] ? 1 : Ni[Oi])) return false; return true; }
function Zh(Ji, Ki, Li) {
var Mi = di(Z()), Ni = { tubos: [], cotas: [] }, Oi = Ji.avisos.length, Pi = D(Ji.prims).length;
var Qi = ac, Ri = $b.length; ac = {};
Mi._kFolha = S(Ki); Mi._area = Ki.area;
Li.desenhar(Mi, 0, 0, Ni); if (Mi.resolverRotulos) Mi.resolverRotulos(Ni);
Ji.avisos.length = Oi; if (Ji.prims) Ji.prims.length = Pi; ac = Qi; $b.length = Ri;
return { T: Mi, chk: Ni };
}
function _h(Ji) {
var Ki = b.enche.escalas, Li = Ji.vistas.filter(function (Ni) { return Ni.ref && Ni.ref.g === "planta"; }).map(function (Ni) { return Ni.ref.e; });
if (!Li.length) return 0;
var Mi = Ki.indexOf(Math.min.apply(null, Li));
return Mi < 0 ? 0 : Ki[Mi + b.enche.acimaDaPlanta] || 0;
}
function $h(Ji, Ki, Li, Mi) {
if (!b.enche.ligado) return;
var Ni = ["planta", "corte", "reserv", "corte-san"], Oi = F(Li.escala, null) ? { planta: 1 } : {}, Pi = [], Qi = Ji.map(function (aj, bj) { return { df: aj, i: bj }; }).filter(function (aj) { return aj.df.vistas && !aj.df.geo; });
function Ri(aj, bj) { return bj.ref.g === "planta" ? "planta" : aj.i + "|" + bj.ref.g.split(":")[0]; }
for (var Si = 0; Si < 60; Si++) {
var Ti = null, Ui = 0, Vi = 9;
Qi.forEach(function (aj) { aj.df.vistas.forEach(function (bj) {
if (!bj.ref) return; var cj = Ri(aj, bj); if (Oi[cj]) return; var dj = Ni.indexOf(bj.ref.g.split(":")[0]);
if (bj.ref.e > Ui || (bj.ref.e === Ui && dj < Vi)) { Ui = bj.ref.e; Ti = cj; Vi = dj; }
}); });
if (!Ti) break;
var Wi = Th(Ui); if (!Wi || Ti !== "planta" && Qi.some(function (aj) { return aj.df.vistas.some(function (bj) { return bj.ref && Ri(aj, bj) === Ti; }) && Wi < _h(aj.df); })) { Oi[Ti] = 1; continue; }
var Xi = Mi.avisos.length, Yi = D(Mi.prims).length, Zi = [], _i = true;
Qi.forEach(function (aj) {
if (!_i || !aj.df.vistas.some(function (fj) { return fj.ref && Ri(aj, fj) === Ti && fj.ref.e > Wi; })) return;
var bj = Uh(aj.df, Ki.area), cj = [], dj = aj.df.vistas.map(function (fj) {
if (!fj.ref || Ri(aj, fj) !== Ti || fj.ref.e <= Wi) return fj;
var gj = cj.filter(function (kj) { return kj.m === fj.ref.monta; })[0]; if (!gj) cj.push(gj = { m: fj.ref.monta, L: fj.ref.monta(Wi) });
var hj = gj.L && gj.L[fj.ref.i];
if (!hj || hj.w > bj.w || hj.h > bj.h) { _i = false; return fj; }
hj._pv = fj._pv; if (fj.naoLiberado) hj.naoLiberado = fj.naoLiberado;
var ij = Zh(Mi, Ki, fj), jj = Zh(Mi, Ki, hj);
if (!Yh(jj.T, ij.T) || ii(jj) > ii(ij)) _i = false;
return hj;
});
if (!_i) return;
var ej = Vh(dj, bj); if (!ej) { _i = false; return; }
Zi.push({ o: aj, itens: ej.itens, ocupacao: ej.ocupacao, a: bj });
});
if (!_i || !Zi.length) { Oi[Ti] = 1; Mi.avisos.length = Xi; if (Mi.prims) Mi.prims.length = Yi; continue; }
var $i = Mi.avisos.slice(0, Xi); Mi.avisos.splice.apply(Mi.avisos, [Xi, Mi.avisos.length - Xi].concat(Mi.avisos.slice(Xi).filter(function (aj) { return $i.indexOf(aj) < 0; })));
Zi.forEach(function (aj) { aj.o.df.vistas = aj.itens; aj.o.df.ocupacao = aj.ocupacao; if (Pi.indexOf(aj.o) < 0) Pi.push(aj.o); });
}
Pi.forEach(function (aj) { var bj = Uh(aj.df, Ki.area); ai(aj.df.vistas, bj); Wh(aj.df.vistas, bj); });
Qi.forEach(function (aj) {
var bj = Uh(aj.df, Ki.area);
bi(aj.df.vistas, bj);
if (aj.df.tipo === "corte-sanitario" && !aj.df.pontos && !aj.df.notasArea && !aj.df.notasNaColuna && aj.df.vistas.length) {
var cj = Math.min.apply(null, aj.df.vistas.map(function (ej) { return ej.px; })), dj = Math.min.apply(null, aj.df.vistas.map(function (ej) { return ej.py; }));
aj.df.vistas.forEach(function (ej) { ej.px -= cj; ej.py -= dj; });
}
});
}
function ai(Ji, Ki) {
var Li = b.entreVistas, Mi = Ji.filter(function (Ui) { return Ui.tipo === "planta"; }), Ni = Ji.filter(function (Ui) { return Ui.tipo !== "planta"; });
if (Mi.length < 2 || Ni.length < 2) return;
var Oi = [Mi], Pi = [], Qi = 0;
Ni.forEach(function (Ui) {
if (Pi.length && Qi + Li + Ui.w > Ki.w) { Oi.push(Pi); Pi = []; Qi = 0; }
Qi += (Pi.length ? Li : 0) + Ui.w; Pi.push(Ui);
});
Oi.push(Pi);
function Ri(Ui) { return Ui.reduce(function (Vi, Wi) { return Vi + Wi.w; }, 0) + Li * (Ui.length - 1); }
function Si(Ui) { return Math.max.apply(null, Ui.map(function (Vi) { return Vi.h; })); }
if (Oi.some(function (Ui) { return Ri(Ui) > Ki.w; }) || Oi.reduce(function (Ui, Vi) { return Ui + Si(Vi); }, 0) + Li * (Oi.length - 1) > Ki.h) return;
var Ti = 0;
Oi.forEach(function (Ui) { var Vi = 0; Ui.forEach(function (Wi) { Wi.px = Vi; Wi.py = Ti; Wi.linha = Ti; Vi += Wi.w + Li; }); Ti += Si(Ui) + Li; });
}
function bi(Ji, Ki) {
var Li = {}, Mi = Ji.filter(function (Pi) { return Pi.tipo === "planta"; });
if (Mi.length === 2 && Math.abs(Mi[0].px - Mi[1].px) < 1 && Mi[0].py > Mi[1].py && Mi[1].py + Mi[0].h + (Mi[0].py - Mi[1].py - Mi[1].h) + Mi[1].h <= Ki.h) {
var Ni = Mi[0].py - Mi[1].py - Mi[1].h, Oi = Mi[1].py;
Mi[0].py = Oi; Mi[1].py = Oi + Mi[0].h + Ni; Mi[0].linha = Mi[0].py; Mi[1].linha = Mi[1].py;
}
Ji.forEach(function (Pi) { if (Pi.tipo === "planta" && Pi.bbY0 != null) (Li[Math.round(Pi.py)] = Li[Math.round(Pi.py)] || []).push(Pi); });
Object.keys(Li).forEach(function (Pi) {
var Qi = Li[Pi]; if (Qi.length < 2) return;
if (Qi.length === 2 && Qi[0].px > Qi[1].px && Qi[0].px >= Qi[1].px + Qi[1].w) {
var Ri = Qi[1].px, Si = Qi[0].px + Qi[0].w - Qi[1].w;
if (Ji.every(function (Xi) { return Qi.indexOf(Xi) >= 0 || [[Ri, Qi[0]], [Si, Qi[1]]].every(function (Yi) { var Zi = Yi[1]; return Yi[0] + Zi.w <= Xi.px || Xi.px + Xi.w <= Yi[0] || Zi.py + Zi.h <= Xi.py || Xi.py + Xi.h <= Zi.py; }); })) { Qi[0].px = Ri; Qi[1].px = Si; }
}
var Ti = Math.min.apply(null, Qi.map(function (Xi) { return Xi.bbY0; })), Ui = Math.min.apply(null, Qi.map(function (Xi) { return Xi.py; }));
var Vi = Qi.map(function (Xi) { return Ui + Xi.bbY0 - Ti; });
var Wi = Qi.every(function (Xi, Yi) {
if (Vi[Yi] + Xi.h > Ki.h) return false;
return Ji.every(function (Zi) { return Qi.indexOf(Zi) >= 0 || Xi.px + Xi.w <= Zi.px || Zi.px + Zi.w <= Xi.px || Vi[Yi] + Xi.h <= Zi.py || Zi.py + Zi.h <= Vi[Yi]; });
});
if (Wi) Qi.forEach(function (Xi, Yi) { Xi.py = Vi[Yi]; });
});
}
function ci(Ji, Ki, Li, Mi, Ni, Oi) {
function Pi(Ui) { return G(Ni + (+Ui - Li) * Ki); }
function Qi(Ui) { return G(Oi + (+Ui - Mi) * Ki); }
function Ri(Ui) { return G(+Ui * Ki); }
function Si(Ui) { var Vi = 0; return Ui.replace(/-?\d*\.?\d+(?:e-?\d+)?/g, function (Wi) { return Vi++ % 2 ? Qi(Wi) : Pi(Wi); }); }
function Ti(Ui) {
return Ui.replace(/([MLHVCSQTAZmlhvcsqtaz])([^MLHVCSQTAZmlhvcsqtaz]*)/g, function (Vi, Wi, Xi) {
var Yi = Wi !== Wi.toUpperCase(), Zi = Wi.toUpperCase(), _i = 0;
return Wi + Xi.replace(/-?\d*\.?\d+(?:e-?\d+)?/g, function ($i) {
var aj = _i++;
if (Zi === "A") { var bj = aj % 7; return bj < 2 ? Ri($i) : bj < 5 ? $i : (Yi ? Ri($i) : (bj === 5 ? Pi($i) : Qi($i))); }
if (Yi) return Ri($i);
if (Zi === "H") return Pi($i); if (Zi === "V") return Qi($i);
return aj % 2 ? Qi($i) : Pi($i);
});
});
}
return String(Ji).replace(/<(line|rect|circle|polygon|polyline|path|image|text|g)\b[^>]*>/g, function (Ui) {
return Ui.replace(/ (x|x1|x2|cx|data-x)="([^"]*)"/g, function (Vi, Wi, Xi) { return " " + Wi + '="' + Pi(Xi) + '"'; })
.replace(/ (y|y1|y2|cy|data-y)="([^"]*)"/g, function (Vi, Wi, Xi) { return " " + Wi + '="' + Qi(Xi) + '"'; })
.replace(/ (width|height|r|rx|ry|font-size|data-w|data-h|data-off)="([^"]*)"/g, function (Vi, Wi, Xi) { return " " + Wi + '="' + Ri(Xi) + '"'; })
.replace(/ stroke-width="([^"]*)"/g, function (Vi, Wi) { return ' stroke-width="' + (+Wi > b.enche.penaMax ? Ri(Wi) : Wi) + '"'; })
.replace(/ (points|data-pts)="([^"]*)"/g, function (Vi, Wi, Xi) { return " " + Wi + '="' + Si(Xi) + '"'; })
.replace(/ d="([^"]*)"/g, function (Vi, Wi) { return ' d="' + Ti(Wi) + '"'; })
.replace(/rotate\((\S+?)[ ,]+(\S+?)[ ,]+(\S+?)\)/g, function (Vi, Wi, Xi, Yi) { return "rotate(" + Wi + " " + Pi(Xi) + " " + Qi(Yi) + ")"; });
});
}
function di(Ji) { return gb(new (f().Desenho)(Ji, [])); }
function ei(Ji) {
var Ki = ih('<g data-corpo="1">' + Ji.s.join("")) || { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
D(Ji.tb).forEach(function (Li) { Ki.x0 = Math.min(Ki.x0, Li[0]); Ki.y0 = Math.min(Ki.y0, Li[1]); Ki.x1 = Math.max(Ki.x1, Li[2]); Ki.y1 = Math.max(Ki.y1, Li[3]); });
return Ki.x1 >= Ki.x0 ? Ki : null;
}
function fi(Ji, Ki, Li, Mi, Ni, Oi, Pi, Qi, Ri) {
function Si(Ti) { for (var Ui = 0; Ui + 1 < Ti.length && Ui < 4; Ui += 2) { Ti[Ui] = Qi + (Ti[Ui] - Oi) * Ni; Ti[Ui + 1] = Ri + (Ti[Ui + 1] - Pi) * Ni; } return Ti; }
Li.s.forEach(function (Ti) { Ji.s.push(ci(Ti, Ni, Oi, Pi, Qi, Ri)); });
$(Ji, Object.keys(Li._vistos || {}));
D(Li.caixas).forEach(function (Ti) { Ti.p.forEach(Si); if (Ji.caixas) Ji.caixas.push(Ti); });
D(Li.tb).forEach(function (Ti) { Ji.tb.push(Si(Ti)); });
D(Li.sg).forEach(function (Ti) { Ji.sg.push(Si(Ti)); });
if (!Ki || !Mi) return;
Object.keys(Mi).forEach(function (Ti) {
var Ui = Mi[Ti];
if (typeof Ui === "number") { Ki[Ti] = (Ki[Ti] || 0) + Ui; return; }
if (!Array.isArray(Ui)) { Ki[Ti] = Ui; return; }
Ki[Ti] = D(Ki[Ti]); Ui.forEach(function (Vi) { Ki[Ti].push(Array.isArray(Vi) ? Si(Vi) : Vi); });
});
}
function gi(Ji) { return !/transform="(translate|scale|matrix)/.test(Ji.s.join("")); }
function hi(Ji, Ki) {
var Li = di(Ji.D.E), Mi = { tubos: [], cotas: [] }, Ni = {}, Oi; for (Oi in Ji) if (Object.prototype.hasOwnProperty.call(Ji, Oi)) Ni[Oi] = Ji[Oi];
Li._kFolha = Ji.D._kFolha; Li._area = Ji.D._area; Li._nVistaRv = Ji.D._nVistaRv; Li._nBloco = Ji.D._nBloco; Li._nClip = Ji.D._nClip; Ni.D = Li; Ni.chk = Mi; Ni.avisos = []; Ni.prims = [];
var Pi = Ki(Ni);
if (Li.resolverRotulos) Li.resolverRotulos(Mi);
return { T: Li, chk: Mi, c: Ni, res: Pi, caixa: ei(Li) };
}
function ii(Ji) { var Ki = le(Ji.T.caixas || [], Ji.chk); return f().sobreposicoes(Ji.T.caixas || []).length + Ki.rotuloTubo.length + Ki.rotuloCota.length; }
function ji(Ji, Ki, Li) {
var Mi = {}, Ni, Oi = b.compacta; for (Ni in Ki) if (Object.prototype.hasOwnProperty.call(Ki, Ni)) Mi[Ni] = Ki[Ni];
function Pi(cj) { var dj = Gd({ area: cj }, Ji.r); return dj.folhas === 1 && !dj.semLugar && dj.cw >= b.enche.celDet; }
if (Ki.tipo === "detalhes") return Pi(Li) ? Mi : null;
if (Ki.tipo === "pressoes") return i().encaixePontos(Ki.linhas, Li.w, Li.h, b.titulo, j()) ? Mi : null;
if (Ki.tipo === "quadro") {
var Qi = Xd({ geo: { area: Li } }, Ki.lq); if (!Qi || Qi.paginas.length !== 1) return null;
Mi.pagina = Qi.paginas[0]; Mi.cartoes = Qi; Mi.nCol = Qi.nCol; Mi.linha = Qi.linha; Mi.larg = Qi.larg;
if (Ki.pontos) {
Mi.pontosY = yh(Qi, Mi.pagina); var Ri = i().encaixePontos(Ki.pontos, Li.w, Li.h - Mi.pontosY, b.titulo, j()); if (!Ri) return null; Mi.pontosCols = Ri.cols;
}
return Mi;
}
var Si = Ki.regioes.some(function (cj) { return cj.tipo === "detalhes"; }), Ti = Si ? [Oi.detLarg * 3, Oi.detLarg * 2, Oi.detLarg] : [0], Ui, Vi = [];
for (Ui = 0; Ui < Ti.length; Ui++) {
var Wi = Ti[Ui]; if (Wi && !Pi({ x: 0, y: 0, w: Wi, h: Li.h })) continue;
var Xi = Li.w - Wi - (Si ? Oi.gapMin : 0) - 8; if (Xi <= 0) continue;
var Yi = A().menorLargura(Ki.lq, { w: Xi, h: Wd(Li).h }, Ud(null)); if (!Yi || Yi.paginas.length !== 1) continue;
var Zi = Si ? 2 : 1, _i = Yi.larg.total + Wi, $i = Math.min(b.enche.vaoMax, (Li.w - _i) / (Zi + 1)), aj = Li.x + (Li.w - _i - $i * (Zi - 1)) / 2;
var bj = {}; for (Ni in Mi) if (Object.prototype.hasOwnProperty.call(Mi, Ni)) bj[Ni] = Mi[Ni];
bj.pagina = Yi.paginas[0]; bj.cartoes = Yi; bj.linha = Yi.linha; bj.larg = Yi.larg; bj.regioes = [{ tipo: "quadro", x: aj, w: Yi.larg.total }];
if (Wi) bj.regioes.push({ tipo: "detalhes", x: aj + Yi.larg.total + $i, w: Wi });
Vi.push(bj);
}
return Vi.length ? Vi : null;
}
function ki(Ji) {
if (!Ji || Ji.geo || (Ji.pontos && !Ji.pontosCresce) || Ji.notasArea || Ji.detalhesNaColuna || Ji.usaColuna) return false;
if (Ji.tipo === "detalhes") return !Ji.parte && /^[^(]*$/.test(E(Ji.titulo));
if (Ji.tipo === "pressoes") return /^[^(]*$/.test(E(Ji.titulo));
if (Ji.tipo === "quadro") return !!(Ji.cartoes && Ji.pagina && Ji.lq && /^[^(]*$/.test(E(Ji.titulo)));
return Ji.tipo === "esqquadro" && !!(Ji.lq && Ji.cartoes) && D(Ji.regioes).every(function (Ki) { return Ki.tipo === "quadro" || Ki.tipo === "detalhes"; });
}
function li(Ji, Ki, Li) {
if (!b.enche.ligado || !ki(Ki)) return null;
var Mi = Ji.geo.area, Ni = b.enche, Oi = Xe && Xe.citReal, Pi = null, Qi;
function Ri(ej) { var fj = {}, gj; for (gj in Ji.geo) if (Object.prototype.hasOwnProperty.call(Ji.geo, gj)) fj[gj] = Ji.geo[gj]; fj.area = ej; return fj; }
for (Qi = 0; Qi < Ni.passos.length; Qi++) for (var Si = 0, Ti = [null]; Si < Ti.length; Si++) {
var Ui = Ni.passos[Qi], Vi = { x: Mi.x, y: Mi.y, w: Mi.w / Ui, h: Mi.h / Ui }, Wi = null, Xi = [];
if (Oi) Xe.citReal = { w: Oi.w / Ui, h: Oi.h / Ui };
try {
if (!Si) Ti = [].concat(ji(Ji, Ki, Vi) || [null]);
var Yi = Ti[Si];
if (Yi) Wi = hi(Ji, function (ej) { ej.geo = Ri(Vi); ej.citFora = Xi; ej.quadroPagina = Yi.pagina; ej.quadroCartoes = Yi.cartoes || null; ej.quadroNCol = Yi.nCol; ej.quadroLinha = Yi.linha; ej.quadroLarg = Yi.larg; ej.parte = Yi.parte; return Li(ej, Yi); });
} catch (ej) { Wi = null; } finally { if (Oi) Xe.citReal = Oi; }
var Zi = Wi && Wi.caixa;
if (Zi && !Ni.foraMutante) Xi.forEach(function (ej) { Zi = { x0: Math.min(Zi.x0, ej.px), y0: Math.min(Zi.y0, ej.py), x1: Math.max(Zi.x1, ej.px + ej.cw), y1: Math.max(Zi.y1, ej.py + ej.ch) }; });
if (!Zi || !gi(Wi.T) || Zi.x0 < Vi.x - Ni.tol || Zi.y0 < Vi.y - Ni.tol || Zi.x1 > Vi.x + Vi.w + Ni.tol || Zi.y1 > Vi.y + Vi.h + Ni.tol) continue;
if (Pi == null) Pi = hi(Ji, function (ej) { ej.citFora = []; return Li(ej, Ki); });
if (ii(Wi) > ii(Pi) || !Yh(Wi.T, Pi.T, /^\$(IT\.|BITOLA|CÓDIGO|QUANT\.)$/)) continue;
var _i = (Zi.x0 + Zi.x1) / 2, $i = (Zi.y0 + Zi.y1) / 2, aj = Math.max(0, (Mi.w - (Zi.x1 - Zi.x0) * Ui) / 2), bj = Math.max(0, (Mi.h - (Zi.y1 - Zi.y0) * Ui) / 2);
if (Ki.tipo !== "detalhes") { aj = Math.min(aj, b.entreVistas); bj = Math.min(bj, b.entreVistas); }
var cj = Mi.x + (_i - Zi.x0) * Ui + aj, dj = Mi.y + ($i - Zi.y0) * Ui + bj;
fi(Ji.D, Ji.chk, Wi.T, Wi.chk, Ui, _i, $i, cj, dj);
D(Wi.c.avisos).forEach(function (ej) { Ji.avisos.push(ej); }); D(Wi.c.prims).forEach(function (ej) { Ji.prims.push(ej); });
Xi.forEach(function (ej) { mi(Ji, cj + (ej.px - _i) * Ui, dj + (ej.py - $i) * Ui, ej.cw * Ui, ej.ch * Ui, ej.h, ej.num); });
return Wi.res;
}
return null;
}
function mi(Ji, Ki, Li, Mi, Ni, Oi, Pi) {
var Qi = Ji.D, Ri = Qi._tituloK, Si = Qi._tituloMaxW; Qi._tituloK = 0.62; Qi._tituloMaxW = Mi - 8;
W(Qi, Ki + 2, Li + 2, Ed.filter(function (Ti) { return Ti.id === "cit"; })[0].titulo, "ESC 1:5", Pi); Qi._tituloK = Ri; Qi._tituloMaxW = Si;
pd(Qi, Ji, Ki, Li + b.titulo - 4, Mi, Li + Ni, Oi);
}
function ni(Ji, Ki, Li) {
var Mi = b.enche, Ni = D(Ki.itens), Oi = Mi.kMax, Pi = b.auto.tituloCel;
if (!Mi.ligado || !Ni.length || Ni.some(function (Si) { return Si.esquema || !Si.iso; })) return 1;
for (var Qi = 0; Qi < Ni.length; Qi++) {
var Ri = hi(Ji, function (Si) { return Li(Si, Ni[Qi], 1); });
if (!Ri.caixa || !gi(Ri.T)) return 1;
Oi = Math.min(Oi, (Ni[Qi].rect.w - 4) / Math.max(Ri.caixa.x1 - Ri.caixa.x0, 1), (Ni[Qi].rect.h - Pi - 4) / Math.max(Ri.caixa.y1 - Ri.caixa.y0, 1));
}
return Oi < Mi.kMin ? 1 : Math.floor(Oi * 100) / 100;
}
function oi(Ji, Ki, Li, Mi) {
var Ni = b.enche, Oi = D(Ki.itens), Pi = Oi.length, Qi = Ji.geo.area, Ri = b.auto.tituloCel, Si = Math.ceil(Ri * Ni.kMax), Ti = b.auto.gap, Ui = Qi.w, Vi = Qi.h - b.titulo, Wi = 4;
if (!Ni.ligado || Pi < 2 || Pi > 3 || Oi.some(function (hj) { return hj.esquema || !hj.iso || hj.iso.geral; })) return null;
var Xi, Yi, Zi;
function _i(hj) {
var ij; Xi = []; Zi = null;
for (ij = 0; ij < Pi; ij++) {
var jj = hi(Ji, function (kj) { return Mi(kj, hj[ij]); });
if (!jj.caixa || !gi(jj.T)) return null;
Xi.push({ w: Math.max(jj.caixa.x1 - jj.caixa.x0, 1), h: Math.max(jj.caixa.y1 - jj.caixa.y0, 1) });
}
Yi = Math.max.apply(null, Xi.map(function (kj) { return kj.w * kj.h; }));
aj(0, []);
return Zi && { k: Zi.k, cols: Zi.cols, larg: Zi.larg, med: Xi };
}
function $i(hj) {
if (hj.some(function (lj) { return lj.length === 1 && Xi[lj[0]].w * Xi[lj[0]].h < Ni.miudo * Yi; })) return;
var ij = hj.map(function (lj) { return Math.max.apply(null, lj.map(function (mj) { return Xi[mj].w; })); }), jj = ij.reduce(function (lj, mj) { return lj + mj; }, 0);
var kj = Math.min(Ni.kMax, (Ui - Ti * (hj.length - 1) - Wi * hj.length) / jj);
hj.forEach(function (lj) { kj = Math.min(kj, (Vi - lj.length * (Si + Wi) - Ti * (lj.length - 1)) / lj.reduce(function (mj, nj) { return mj + Xi[nj].h; }, 0)); });
kj = Math.floor(kj * 100) / 100;
if (!Zi || kj > Zi.k) Zi = { k: kj, cols: hj.map(function (lj) { return lj.slice(); }), larg: ij };
}
function aj(hj, ij) {
if (hj === Pi) { $i(ij); return; }
ij.forEach(function (jj) { jj.push(hj); aj(hj + 1, ij); jj.pop(); });
ij.push([hj]); aj(hj + 1, ij); ij.pop();
}
var bj = _i(Oi);
var cj = false;
Oi.forEach(function (hj, ij) {
if (!bj || !hj.iso.refaz) return;
var jj = hj.iso.mmPorM * bj.k, kj = jj * Ni.ganhoIso, lj = Oi;
Ni.refazW.forEach(function (mj) {
var nj = hj.iso.refaz({ w: Ui * mj, h: Vi * Ni.refazH }); if (!nj || nj.coube === false) return;
var oj = lj.slice(), pj = {}, qj; for (qj in hj) if (Object.prototype.hasOwnProperty.call(hj, qj)) pj[qj] = hj[qj];
pj.iso = nj; oj[ij] = pj;
var rj = _i(oj); if (rj && rj.k >= 1 && nj.mmPorM * rj.k >= kj) { bj = rj; cj = true; Oi = oj; kj = nj.mmPorM * rj.k; }
});
});
Zi = bj; if (Zi) Xi = Zi.med;
if (!Zi || (Ki.soLivre || cj ? Zi.k < 1 : Zi.k < Ni.kMin || Zi.k < Li * Ni.ganhoLivre)) return null;
var dj = Zi.k, ej = (Ui - Ti * (Zi.cols.length - 1) - Zi.larg.reduce(function (hj, ij) { return hj + ij * dj + Wi; }, 0)) / Zi.cols.length, fj = Qi.x, gj = [];
Zi.cols.forEach(function (hj, ij) {
var jj = Zi.larg[ij] * dj + Wi + ej, kj = hj.map(function (nj) { return Xi[nj].h * dj + Si + Wi; }), lj = (Vi - Ti * (hj.length - 1) - kj.reduce(function (nj, oj) { return nj + oj; }, 0)) / hj.length, mj = Qi.y + b.titulo;
hj.forEach(function (nj, oj) { gj[nj] = { x: fj, y: mj, w: jj, h: kj[oj] + lj }; mj += kj[oj] + lj + Ti; });
fj += jj + Ti;
});
return { k: dj, itens: Oi.map(function (hj, ij) {
var jj = {}, kj, lj = gj[ij]; for (kj in hj) if (Object.prototype.hasOwnProperty.call(hj, kj)) jj[kj] = hj[kj];
jj.rect = lj; jj.miolo = { x: lj.x, y: lj.y + Si - Ri, w: lj.w, h: lj.h - (Si - Ri) }; jj.kTit = Math.min(1, b.tituloVista.kCelula * dj); return jj;
}) };
}
var pi = /^(isolinha|corte-sanitario)$/;
function qi(Ji) { return !!Ji && pi.test(E(Ji.tipo)) && !Ji.geo && !Ji.usaColuna && !Ji.pontos && !Ji.notasArea && !Ji.notasNaColuna && !Ji.detalhesNaColuna && !Ji.partes; }
function ri(Ji) { return D(Ji.vistas || Ji.itens).length + (Ji.isoFaixa ? 1 : 0); }
function si(Ji, Ki) {
var Li = b.entreVistas, Mi = b.enche, Ni = Ji.map(function (Wi) { return Wi.x1 - Wi.x0; }), Oi = Ji.map(function (Wi) { return Wi.y1 - Wi.y0; }), Pi = Ji.length;
function Qi(Wi) { return Wi.reduce(function (Xi, Yi) { return Xi + Yi; }, 0); }
var Ri = Qi(Oi) + Li * (Pi + 1) <= Ki.h && Math.max.apply(null, Ni) + Li * 2 <= Ki.w, Si = !Ri && Qi(Ni) + Li * (Pi + 1) <= Ki.w && Math.max.apply(null, Oi) + Li * 2 <= Ki.h;
if (!Ri && !Si) return null;
var Ti = Math.max(Li, Math.min(Mi.vaoMax, Ri ? (Ki.h - Qi(Oi) - Li * 2) / (Pi - 1) : (Ki.w - Qi(Ni) - Li * 2) / (Pi - 1))), Ui = Ki.x + Li, Vi = Ki.y + Li;
return Ji.map(function (Wi, Xi) { var Yi = { x: Ui, y: Vi }; if (Ri) Vi += Oi[Xi] + Ti; else Ui += Ni[Xi] + Ti; return Yi; });
}
function ti(Ji) { return Ji > 1 ? "CORTES ESQUEMÁTICOS" : "CORTE ESQUEMÁTICO"; }
function ui(Ji) { return E(Ji).replace(/ E CORTES ESQUEMÁTICOS/g, " E CORTE ESQUEMÁTICOS").replace(/^CORTES ESQUEMÁTICOS/, "CORTE ESQUEMÁTICO"); }
function vi(Ji) {
var Ki = {}, Li, Mi = Ji[0].df, Ni = [], Oi = [], Pi = [], Qi = [], Ri = [], Si = [], Ti = 0, Ui = /^CORTES? ESQUEMÁTICOS?$/;
for (Li in Mi) if (Object.prototype.hasOwnProperty.call(Mi, Li)) Ki[Li] = Mi[Li];
Ji.forEach(function (Vi) {
var Wi = Vi.df, Xi = E(Wi.titulo).split(" - "), Yi = Xi[0];
if (Ui.test(Yi)) { Ti += Xi.length > 1 ? Xi[Xi.length - 1].split(/[;,]\s*/).length : 1; Yi = ti(1); }
if (Ni.indexOf(Yi) < 0) Ni.push(Yi);
if (Xi.length > 1) Xi[Xi.length - 1].split(/[;,]\s*/).forEach(function (Zi) { if (Zi && Oi.indexOf(Zi) < 0) Oi.push(Zi); });
D(Wi.ambientes).forEach(function (Zi, _i) { Pi.push(Zi); Qi.push(D(Wi.grupos)[_i]); });
if (Wi.ambiente) { Pi.push({ id: Wi.ambiente }); Qi.push(null); }
Ri = Ri.concat(D(Wi.vistas)); Si = Si.concat(D(Wi.itens));
if (Wi.tipo === "isolinha") { Ki.tipo = Wi.tipo; Ki.grupo = Wi.grupo; }
});
Ki.titulo = Ni.map(function (Vi) { return Ui.test(Vi) ? ti(Ti) : Vi; }).join(" E ") + (Oi.length ? " - " + Oi.join("; ") : "");
Ki.partes = Ji; Ki.ambientes = Pi; Ki.grupos = Qi; Ki.ambiente = null; Ki.vistas = Ri.length ? Ri : null; Ki.itens = Si; Ki.ocupacao = null;
return Ki;
}
function wi(Ji, Ki, Li, Mi, Ni) {
var Oi = b.enche, Pi = Ki.w * Ki.h, Qi = [], Ri = null, Si = 0;
if (!Oi.ligado) return Ji;
var Ti = [];
Ji.forEach(function (Xi) {
var Yi = Ti[Ti.length - 1];
if (Ti.length > 1 && qi(Xi) && qi(Yi) && Xi.tipo === "isolinha" && Yi.tipo === "isolinha") {
var Zi = {}, _i; for (_i in Yi) if (Object.prototype.hasOwnProperty.call(Yi, _i)) Zi[_i] = Yi[_i];
Zi.itens = Yi.itens.concat(Xi.itens); Zi.soLivre = true; Zi.titulo = bh(Zi.itens);
if (Mi(Zi)) { Ti[Ti.length - 1] = Zi; Si++; return; }
}
Ti.push(Xi);
});
Ji = Ti;
function Ui(Xi, Yi) { var Zi = Li(Xi, Yi, 0, 0); return Zi && Zi.caixa && gi(Zi.T) ? { df: Xi, num0: Yi, caixa: Zi.caixa } : null; }
function Vi(Xi) { return (Xi.x1 - Xi.x0) * (Xi.y1 - Xi.y0); }
function Wi() {
if (!Ri) return;
if (Ri.partes.length > 1) {
var Xi = si(Ri.partes.map(function (Yi) { return Yi.caixa; }), Ki);
Ri.partes.forEach(function (Yi, Zi) { Yi.tx = Xi[Zi].x; Yi.ty = Xi[Zi].y; });
Qi.push(vi(Ri.partes)); Si += Ri.partes.length - 1;
} else Qi.push(Ri.partes[0].df);
Ri = null;
}
Ji.forEach(function (Xi, Yi) {
if (!Yi || !qi(Xi)) { Wi(); Qi.push(Xi); return; }
var Zi = Ui(Xi, Ri ? Ri.n : 0);
if (Ri && Zi && (Vi(Zi.caixa) < Oi.ocupJunta * Pi || Ri.partes.some(function ($i) { return Vi($i.caixa) < Oi.ocupJunta * Pi; })) &&
si(Ri.partes.map(function ($i) { return $i.caixa; }).concat([Zi.caixa]), Ki)) { Ri.partes.push(Zi); Ri.n += ri(Xi); return; }
var _i = Ri && Ri.n; Wi();
if (_i) Zi = Ui(Xi, 0);
if (Zi) Ri = { partes: [Zi], n: ri(Xi) }; else Qi.push(Xi);
});
Wi();
if (Si) Ni.push(Si + " folha(s) a menos: desenhos que enchiam pouco a folha foram juntados na vizinha.");
return Qi;
}
function xi(Ji) { var Ki = b.auto.tituloCel; return { x: Ji.x + 2, y: Ji.y + Ki + 2, w: Ji.w - 4, h: Ji.h - Ki - 4 }; }
function yi(Ji, Ki, Li) {
Ve = Li && typeof Li.foto3d === "function" ? Li.foto3d : null; We = null; Ee = {};
Sd = Li && Li.icones && typeof Li.icones === "object" ? Li.icones : null;
Li = Li || {};
Fe = v() && Li.ajustes ? v().normalizar(Li.ajustes) : null; Ge = null; He = {};
var Mi = [], Ni = e(), Oi = f(), Pi = g(), Qi = n(), Ri = ze(Li);
if (!Ni || !Ni.carimboRA || !Oi || !Pi || !Qi) return { ok: false, folhas: [], avisos: ["Motores de prancha (prancha.js, acopranchas.js, hidisometrico.js, biminst.js) não carregados."] };
if (!Ji || !Ji.sistemas || !Ki || !Ki.estado) return { ok: false, folhas: [], avisos: ["Resultado do cálculo ou modelo vazio: não há pranchas para gerar."] };
if (Ve && Ri.contexto !== "translucido") { var Si = Ve; Ve = function (dl) { var el = {}; for (var fl in dl) if (Object.prototype.hasOwnProperty.call(dl, fl)) el[fl] = dl[fl]; el.soLinhas = true; return Si(el); }; }
if (Ve && Li.cacheFotos && typeof Li.cacheFotos === "object") { var Ti = Ve, Ui = Li.cacheFotos; Ve = function (dl) { var el = JSON.stringify(dl); if (Ui[el]) return Ui[el]; var fl = Ti(dl); if (fl && fl.ok) Ui[el] = fl; return fl; }; }
var Vi = Qb(Qi.rede(Ki.estado, Ki.avaliarFam)), Wi = Pi.indicesResultado(Ji), Xi = Z(); Wi.pressao = r(Ji, Ki, Vi);
Xe = Ye(Vi, Ki, Wi);
var Yi = D(Li.pavimentos).filter(function (dl) { return dl && isFinite(+dl.cota); }).map(function (dl) { return { nome: E(dl.nome), cota: +dl.cota }; }).sort(function (dl, el) { return dl.cota - el.cota; });
if (!Yi.length) { Yi = [{ nome: "PISO", cota: 0 }]; Mi.push("Pavimentos não informados: um pavimento único na cota 0 do modelo."); }
Yi.forEach(function (dl, el) { dl.topo = el + 1 < Yi.length ? Yi[el + 1].cota : Infinity; dl.base = el ? dl.cota - b.cortePiso : -Infinity; dl.sup = el + 1 < Yi.length ? Yi[el + 1].cota - b.cortePiso : Infinity; });
var Zi = Ri.formato === "AUTO" ? xe(Ni, Vi, Yi, Ri) : (Ni.FORMATOS && Ni.FORMATOS[Ri.formato] ? Ri.formato : "A1"), _i = X(Ni, Zi);
var $i = Ji.sistemas || {}, aj = ["agua_fria", "esgoto"].concat($i.agua_quente ? ["agua_quente"] : [], $i.pluvial ? ["pluvial"] : [], $i.industrial ? ["industrial"] : [], $i.gas ? ["gas"] : []);
var bj = D(Li.sistemas).length ? Li.sistemas : aj;
var cj = bj.filter(function (dl) { return dl !== "incendio" && dl !== "tratamento"; });
var dj = !D(Li.sistemas).length || bj.indexOf("incendio") >= 0, ej = !D(Li.sistemas).length || bj.indexOf("tratamento") >= 0;
var fj = Ri.conjuntos;
if (fj.plantas === false) Mi.push("Plantas desmarcadas em 'O que sai': as pranchas saem SEM a planta de água fria e esgoto. Marque 'Plantas' para incluí-las.");
var gj = (function () { var dl = D(Vi.trechos).filter(function (el) { return el.sistema === "agua_fria"; }); return Bi(Pi, dl, Li); })();
k(Ki, gj, Wi); Xe.mudaDN = m(Wi);
var hj = E(Li.prefixo).trim() ? Ri.prefixo : (E(Li.codigo).trim() ? E(Li.codigo).trim().toUpperCase() : Ri.prefixo);
var ij = E(Li.codigo).trim() || hj, jj = Ri.revisao, kj = E(Li.data).trim() || K();
var lj = D(Li.ambientes).length ? Li.ambientes : mc(Ki.estado, Yi), mj = Kb(Ki.estado);
if (!D(Li.ambientes).length) jc(lj, Vi, mj, Mi);
D(Li.ambientes).forEach(function (dl) { if (dl && dl.chamada && !D(dl.aparelhos).length) Mi.push("Chamada \u201c" + E(dl.nome) + "\u201d: não há louça/aparelho dentro do retângulo, por isso ela não virou folha de detalhe. Aumente o retângulo até as peças ou apague a chamada."); });
var nj = Yi; Yi = Rb(Ki.estado, Vi, lj, Yi);
if (Yi.length < nj.length) Mi.push("Níveis de referência sem ambiente nem rede própria não viram pavimento: " + nj.filter(function (dl) { return !Yi.some(function (el) { return el.nome === dl.nome && el.cota === dl.cota; }); }).map(function (dl) { return dl.nome; }).join(", ") + " (a rede deles segue no pavimento de baixo).");
var oj = [], pj = [], qj = false;
var rj = { modelo: Ki, rede: Vi, ix: Wi, colunas: gj, nomeAp: mj, avisos: Mi, geo: _i, pavs: Yi, AP: Oi, cfg: Ri, prims: pj, n: 0, ambientes: lj };
var sj = [[25, 25], [25, 50], [50, 25], [50, 50], [75, 50]];
var tj = { modelo: Ki, rede: Vi, ix: Wi, ambientes: lj, nomeAp: mj, avisos: Mi, geo: _i, pavs: Yi, AP: Oi, cfg: Ri };
var uj = Sb(Ki.estado, lj, Yi);
var vj = lj.filter(function (dl) { return !(dl && dl.externo); });
var wj = Ri.mosaico !== false && Ri.agrupar !== false;
var xj = fj.ambientes ? Eh(tj, uj, { geo: _i, r: Ji, colunas: gj, prefixo: hj, qr: !!fe(Ri), faixa: wj, primeira: !fj.plantas && !fj.cortes }) : [];
var yj = fj.cortes ? Dh(xj) : {}, zj = 0;
Xe.folhaResv = !!fj.reservatorio && Dc(Ki).some(function (dl) { return vf(rj, dl); });
var Aj = Xe.cxTigre ? od(rj, Xa().E.T.nota, b.detalhe.largReal) : null; Xe.citReal = Aj ? { w: b.detalhe.largReal, h: Aj.h } : null;
if (Xe.cxTigre && !Aj) Mi.push("Detalhe da caixa de inspeção: nenhuma caixa do modelo está ligada à rede - o corte da peça não sai.");
rj.folhaResv = Xe.folhaResv;
rj.salasAgua = tj.salasAgua; rj.cfSalas = tj.cfSalas;
var Bj = (fj.plantas || fj.cortes) ? Yi.map(function (dl) {
var el = Na(rj, dl);
var fl = fj.plantas ? cj.map(function (il) { return { sis: il, trs: ea(Vi, il, dl).filter(function (jl) { return !el.tubo(jl); }) }; }).filter(function (il) { return il.trs.some(function (jl) { return !jl.vertical; }); }).filter(function (il) { return Wb(rj, il.trs, dl, Mi, il.sis); }) : [];
var gl = [], hl = [];
if (fj.cortes) wc(rj, dl).forEach(function (il, jl) { il.pv = dl; il.n = jl + 1; hl.push(il); if (Hh(yj, il)) { zj++; return; } gl.push(_a(rj, il, _i.area)); });
return { pv: dl, ps: fl, phs: hl, cortes: gl, exts: fl.map(function (il) { return xa(rj, il.trs, dl); }) };
}) : [];
function Cj(dl, el, fl) {
var gl = dl.phs, hl = []; dl.ps.forEach(function (jl, kl) {
var ll = function (ml) { var nl = Ra(rj, jl.sis, jl.trs, dl.pv, ml, "PLANTA DE " + (M[jl.sis] || jl.sis).toUpperCase() + (jl.sis === "esgoto" && (!Xe || Xe.sis.ventilacao) ? " E VENTILAÇÃO" : "") + " - " + dl.pv.nome.toUpperCase(), kl === 0 ? gl : null); nl.ref = { g: "planta", e: ml, i: 0, monta: ll }; return [nl]; };
hl.push(ll(el)[0]); });
hl = hl.concat((fl || dl.cortes).map(function (jl) { var kl = {}; for (var ll in jl) if (Object.prototype.hasOwnProperty.call(jl, ll)) kl[ll] = jl[ll]; return kl; }));
var il = Ea(rj, dl); if (il) hl.push(il);
return { itens: hl, folhas: ab(hl, _i.area, Ri.agrupar) };
}
var Dj = []; Bj.forEach(function (dl) { Dj = Dj.concat(dl.exts); });
var Ej = Dj.length ? $a(rj, Dj) : null;
var Fj = Bj.map(function (dl) { return Cj(dl, Ej); });
var Gj = b.escalas.indexOf(Ej);
if (Bj.some(function (dl) { return dl.ps.length > 1; }) && !F(Ri.escala, null) && Gj >= 0 && Gj + 1 < b.escalas.length && b.escalas[Gj + 1] <= b.escalaAlvo && Ri.agrupar !== false) {
var Hj = Bj.map(function (dl) { return Cj(dl, b.escalas[Gj + 1]); });
var Ij = function (dl) { return dl.reduce(function (el, fl) { return el + fl.folhas.length; }, 0); };
if (Ij(Hj) < Ij(Fj)) { Fj = Hj; Ej = b.escalas[Gj + 1]; }
}
if (!F(Ri.escala, null) && Ri.agrupar !== false && Ej && Fj.length && !Dj.some(function (dl) { return dl && dl.recorte; })) {
var Jj = Fj.reduce(function (dl, el) { return dl + el.folhas.length; }, 0), Kj = _i.area, Lj = b.folgaVista * 2 + b.folgaRotulos;
var Mj = function (dl) { var el = 1000 / dl; return Dj.every(function (fl) { return fl.W * el + Lj <= Kj.w && fl.H * el + Lj + b.titulo <= Kj.h; }); };
for (var Nj = 0; Nj < sj.length; Nj++) {
var Oj = sj[Nj][0], Pj = sj[Nj][1]; if (Oj >= Ej || !Mj(Oj)) continue;
var Qj = Mi.length, Rj = D(rj.prims).length;
var Sj = Bj.map(function (dl) { return dl.cortes.map(function (el) { var fl = {}; for (var gl in el.ph) if (Object.prototype.hasOwnProperty.call(el.ph, gl)) fl[gl] = el.ph[gl]; return _a(rj, fl, Kj, Math.min(Pj, el.escala)); }); });
var Tj = Sj.every(function (dl) { return dl.every(function (el) { return el.w <= Kj.w && el.h <= Kj.h; }); });
var Uj = Tj ? Bj.map(function (dl, el) { return Cj(dl, Oj, Sj[el]); }) : null;
if (Uj && Uj.every(function (dl) { return dl.itens.every(function (el) { return el.w <= Kj.w && el.h <= Kj.h; }); }) && Uj.reduce(function (dl, el) { return dl + el.folhas.length; }, 0) <= Jj) { Fj = Uj; Ej = Oj; break; }
Mi.length = Qj; if (rj.prims) rj.prims.length = Rj;
}
}
var Vj = {};
if (fj.reservatorio && fj.plantas && Ri.mosaico !== false && Ri.agrupar !== false) Dc(Ki).forEach(function (dl, el) {
if (![dl.x, dl.y, dl.z].every(function (gl) { return isFinite(gl); })) return;
var fl = qf(rj, dl);
Bj.forEach(function (gl, hl) { if (gl.pv === fl) Fj[hl].folhas.forEach(function (il, jl) {
if (Vj[el] || !il.itens.some(function (ll) { return ll.tipo === "planta"; })) return;
var kl = Af(rj, dl, il); if (kl) { kl.caixas = D(il.caixas).concat([dl.nome]); Fj[hl].folhas[jl] = kl; Vj[el] = true; }
}); });
});
Bj.forEach(function (dl, el) {
var fl = dl.pv, gl = Fj[el];
gl.folhas.forEach(function (hl) {
var il = hl.itens.filter(function (ml) { return ml.tipo === "planta"; }), jl = hl.itens.filter(function (ml) { return ml.tipo === "corte"; }), kl = hl.itens.filter(function (ml) { return ml.tipo === "chave"; });
if (!il.length && kl.length) { oj.push({ id: "planta-" + oj.length, titulo: "PLANTA-CHAVE" + (jl.length ? " E CORTES DAS PAREDES HIDRÁULICAS" : "") + " - " + fl.nome.toUpperCase(), tipo: "planta", vistas: hl.itens, pv: fl, grupo: "plantas", ocupacao: hl.ocupacao }); return; }
var ll = hl.itens.length === 1 && il.length ? il[0].titulo
: (il.length ? (il.length > 1 ? "PLANTAS DE " + il.map(function (ml) { return ml.titulo.replace(/^PLANTA DE /, "").replace(/ - [^-]+$/, ""); }).join(", ") : il[0].titulo.replace(/ - [^-]+$/, "")) : "") +
(jl.length ? (il.length ? " E " : "") + "CORTES DAS PAREDES HIDRÁULICAS" : "") + (hl.itens.length === 1 && il.length ? "" : " - " + fl.nome.toUpperCase());
if (D(hl.caixas).length) ll += " - RESERVATÓRIO " + hl.caixas.map(function (ml) { return E(ml).toUpperCase(); }).join(" E ");
oj.push({ id: (il.length ? "planta-" : "cortes-") + oj.length, titulo: ll, tipo: il.length ? "planta" : "cortes", vistas: hl.itens, pv: fl, grupo: il.length ? "plantas" : "cortes", ocupacao: hl.ocupacao });
});
});
if (fj.plantas) {
if ($i.incendio && dj) Yi.forEach(function (dl) {
var el = ea(Vi, "incendio", dl), fl = D(Vf($i.incendio.hidrantes).pontos).filter(function (hl) { return hl.pavimento === dl.nome; }), gl = Wf($i.incendio, dl.nome);
if (el.length || fl.length || gl.length) oj.push({ id: "planta-in-" + oj.length, titulo: "PLANTA DE INCÊNDIO - HIDRANTES E EXTINTORES - " + dl.nome.toUpperCase(), tipo: "incendio", sis: "incendio", trs: el, pv: dl, grupo: "plantas" });
});
if ($i.tratamento && ej) oj.push({ id: "tratamento", titulo: "TRATAMENTO - PLANTA E CORTE DAS UNIDADES (COTADAS)", tipo: "tratamento", grupo: "plantas" });
}
xj.forEach(function (dl) { oj.push(dl); });
var Wj = []; oj.forEach(function (dl) { if (dl.tipo === "ambientes") D(dl.ambientes).forEach(function (el, fl) { Wj.push({ am: el, pv: dl.pv, g: D(dl.grupos)[fl] }); }); });
var Xj = Wj.length > 0, Yj = { iso: 0, persp: 0, esqIso: 0, fora: 0 };
function Zj(dl, el) {
var fl = E(dl.nome).toUpperCase(), gl = (dl.x0 + dl.x1) / 2, hl = (dl.z0 + dl.z1) / 2, il = el || Ob(Ki.estado, dl, Yi);
return Wj.some(function (jl) {
if (il && jl.pv && nh(il) !== nh(jl.pv)) return false;
return E(jl.am.nome).toUpperCase() === fl || (gl >= jl.am.x0 - 0.05 && gl <= jl.am.x1 + 0.05 && hl >= jl.am.z0 - 0.05 && hl <= jl.am.z1 + 0.05);
});
}
var _j = { desenhos: [], avisos: [] }, $j = null;
var ak = {}, bk = (!Ve && Ri.mosaico !== false && Ri.agrupar !== false) ? $g(_i.area) : null;
if (fj.isometricos) {
var ck = Xj ? vj.filter(function (dl) { return !Zj(dl, null); }) : (vj.length ? vj : lj);
if (Xj) Yj.iso = vj.length - ck.length;
var dk = function (dl) { return { pavimentos: Yi, ambientes: ck, semFora: Xj, foraMin_m: fj.plantas ? b.compacta.foraAmbMinM : 0, nomeAparelho: mj, nomePeca: function (el) { return Gb(Vi, el); }, sistemas: cj.filter(function (el) { return el === "agua_fria" || el === "esgoto" || el === "agua_quente"; }),
area: dl }; };
var ek = function (dl) { return { w: dl.cw - 2 * b.folgaFolha, h: dl.ch - b.auto.tituloCel - b.folgaFolha }; };
var fk = { w: _i.area.w - 2 * b.folgaFolha, h: _i.area.h - b.titulo - b.folgaFolha };
if (ck.length || !Xj) _j = Pi.gerar(Ji, Ki, dk(bk ? ek(bk) : fk));
D(_j.avisos).forEach(function (dl) { Mi.push(dl); });
D(_j.desenhos).forEach(function (dl) {
var el = null; if (Ve && Ri.isoLinha !== true) { try { el = Ue(tj, dl); } catch (gl) { el = null; Mi.push("Isométrico " + dl.titulo + ": o desenho do modelo falhou (" + (gl && gl.message || gl) + "); saiu o de linha."); } }
var fl = lj.filter(function (gl) { return E(gl.nome).toUpperCase() === E(dl.grupo).toUpperCase(); })[0];
if (fl && dl.sistema && !kc(fl, [dl.sistema])) return;
if (!/^fora dos ambientes$/i.test(E(dl.grupo))) ak[E(dl.grupo).toUpperCase()] = 1;
if (el) oj.push({ id: dl.id, titulo: dl.titulo, tipo: "perspectiva", persp: el, pv: el.pv, grupo: "isometricos", isoDe: dl });
else oj.push({ id: dl.id, titulo: dl.titulo, tipo: "iso", iso: dl, grupo: "isometricos" });
});
var gk = oj.filter(function (dl) { return dl.tipo === "iso" && dl.iso && D(_j.desenhos).indexOf(dl.iso) >= 0; });
if (bk && gk.length && gk.length < bk.celulas.length) {
var hk = $g(_i.area, gk.length), ik = null;
try { ik = Pi.gerar(Ji, Ki, dk(ek(hk))); } catch (dl) { ik = null; }
var jk = {}; D(ik && ik.desenhos).forEach(function (dl) { jk[dl.id] = dl; });
if (gk.every(function (dl) { return jk[dl.iso.id]; })) { gk.forEach(function (dl) { dl.iso = jk[dl.iso.id]; }); bk = hk; }
}
gk.forEach(function (dl) {
var el = dl.iso; if (el.coube !== false) return;
el.refaz = function (fl) { var gl = null; try { gl = Pi.gerar(Ji, Ki, dk(fl)); } catch (hl) { return null; } return D(gl && gl.desenhos).filter(function (hl) { return hl.id === el.id; })[0] || null; };
});
if (Xj) {
var kk = Ih(tj, Ji, { sistemas: cj, cadAmbs: Wj, soltos: ck, feitos: D(_j.desenhos), area: fk, areaCel: ek, juntar: Ri.mosaico !== false && Ri.agrupar !== false, colunaMinima_m: Li.colunaMinima_m });
$j = kk.refaz || null; Yj.fora += kk.curtos; kk.avisos.forEach(function (dl) { Mi.push(dl); }); kk.defs.forEach(function (dl) { oj.push(dl); });
_j.desenhos = D(_j.desenhos).concat(kk.desenhos);
}
}
if (fj.perspectivas) {
var lk = Ri.perspectiva.ambientes.map(function (dl) { return dl.toUpperCase(); });
uj.forEach(function (dl) {
vj.forEach(function (el) {
if (!Ub(tj, el, dl)) return;
if ((Xj && Zj(el, dl)) || ak[E(el.nome).toUpperCase()] || ak[E(el.id).toUpperCase()]) { Yj.persp++; return; }
if (lk.length && lk.indexOf(E(el.id).toUpperCase()) < 0 && lk.indexOf(E(el.nome).toUpperCase()) < 0) return;
if (el.semSis && !kc(el, cj.filter(function (gl) { return /^(agua_fria|agua_quente|esgoto|ventilacao)$/.test(gl); }))) return;
var fl = Te(tj, el, dl);
if (fl && Vb(fl)) { Mi.push("Perspectiva " + E(el.nome) + " - " + dl.nome + ": sem tubo nem peça (folha vazia) - suprimida."); fl = null; }
if (fl) oj.push({ id: "perspectiva-" + el.id + "-" + oj.length, titulo: "PERSPECTIVA ISOMÉTRICA - " + E(el.nome).toUpperCase() + (uj.length > 1 ? " - " + dl.nome.toUpperCase() : ""), tipo: "perspectiva", persp: fl, pv: dl, grupo: "perspectivas", ambiente: el.id });
});
});
}
if (fj.isometricos) uj.forEach(function (dl) {
vj.forEach(function (el) {
if (!Ub(tj, el, dl)) return;
if ((Xj && Zj(el, dl)) || ak[E(el.nome).toUpperCase()] || ak[E(el.id).toUpperCase()]) { Yj.esqIso++; return; }
[["ÁGUA", ["agua_fria", "agua_quente"]], [Xe && !Xe.sis.ventilacao ? "ESGOTO" : "ESGOTO E VENTILAÇÃO", ["esgoto", "ventilacao"]]].forEach(function (fl) {
var gl = fl[1].filter(function (il) { return cj.indexOf(il) >= 0 || (il === "ventilacao" && cj.indexOf("esgoto") >= 0); }); if (!gl.length) return; if (!kc(el, gl)) return;
var hl = null; try { hl = ff(tj, el, dl, gl); } catch (il) { hl = null; Mi.push("Esquema isométrico " + E(el.nome) + ": " + (il && il.message || il)); }
if (hl && Vb(hl)) { Mi.push("Esquema isométrico " + E(el.nome) + " - " + fl[0] + ": só um toco de tubo (folha quase vazia) - suprimido."); hl = null; }
if (hl) oj.push({ id: "esquemaiso-" + el.id + "-" + fl[0].charAt(0) + "-" + oj.length, titulo: "ESQUEMA ISOMÉTRICO - " + fl[0] + " - " + E(el.nome).toUpperCase() + (uj.length > 1 ? " - " + dl.nome.toUpperCase() : ""), tipo: "esquemaIso", persp: hl, pv: dl, grupo: "isometricos", ambiente: el.id });
});
});
});
if (!Xj && (Yj.persp || Yj.esqIso)) Mi.push("Uma representação por ambiente: o isométrico de cada ambiente já está na prancha; não repeti " + [Yj.persp ? Yj.persp + " perspectiva(s)" : "", Yj.esqIso ? Yj.esqIso + " esquema(s) isométrico(s)" : ""].filter(Boolean).join(" nem ") + ".");
if (Xj && (Yj.iso || Yj.persp || Yj.esqIso || Yj.fora || zj)) Mi.push("Isométrico por ambiente já mostra planta, vista cotada e isométrico de cada ambiente: não repeti " + [zj ? zj + " elevação(ões) já cotada(s) na folha do ambiente" : "", Yj.iso ? Yj.iso + " isométrico(s) por ambiente" : "", Yj.persp ? Yj.persp + " perspectiva(s)" : "", Yj.esqIso ? Yj.esqIso + " esquema(s) isométrico(s)" : "", Yj.fora ? Yj.fora + " isométrico(s) geral(is) que só teriam toco de tubo fora dos ambientes (< " + b.compacta.foraAmbMinM + " m)" : ""].filter(Boolean).join(", ") + ".");
var mk = vj.filter(function (dl) { return uj.some(function (el) { return Ub(tj, dl, el); }); }).length, nk = uj.length <= b.compacta.pavMax && mk <= b.compacta.ambMax;
if (fj.isoprancha && nk && (Xj || fj.isometricos)) Mi.push("Obra pequena (" + uj.length + " pavimento, " + mk + " ambiente(s) molhado(s)): a prancha única de isométricos não foi gerada (repetiria o isométrico por ambiente).");
else if (fj.isoprancha) {
var ok = X(Ni, Ri.isoFormato);
uj.forEach(function (dl) {
var el = []; try { el = Zg(tj, dl, vj, cj, uj); } catch (hl) { el = []; Mi.push("Isométricos (prancha única) " + dl.nome + ": " + (hl && hl.message || hl)); }
if (Xj) { var fl = el.length; el = el.filter(function (hl) { return !hl.porAmbiente; }); if (fl > el.length) Mi.push("Isométricos (prancha única) " + dl.nome + ": " + (fl - el.length) + " isométrico(s) por ambiente já estão no caderno de cada ambiente; ficaram fora da prancha única" + (el.length ? "." : ", que não saiu (não sobrou desenho).")); }
var gl = el.length ? _g(el, ok) : [];
gl.forEach(function (hl, il) {
oj.push({ id: "isoprancha-" + oj.length, titulo: "ISOMÉTRICOS - " + (il ? "ESQUEMAS" : "GERAL E ESQUEMAS") + (uj.length > 1 ? " - " + dl.nome.toUpperCase() : "") + (gl.length > 1 ? " (" + (il + 1) + "/" + gl.length + ")" : ""), tipo: "isoprancha", itens: hl, pv: dl, grupo: "isoprancha", geo: ok });
});
});
}
var pk = fj.esquema && Ri.corteSanitario !== false ? Cf(rj) : null;
if (pk && Ri.mosaico !== false && Ri.agrupar !== false) pk.folhas = pk.folhas.filter(function (dl) {
return !oj.some(function (el) {
if (!el.vistas || el.geo || (el.grupo !== "plantas" && el.grupo !== "cortes")) return false; var fl = ab(yf(el.vistas).concat(yf(dl.itens)), _i.area); if (fl.length !== 1) return false;
el.vistas = fl[0].itens; el.ocupacao = fl[0].ocupacao; el.titulo += " E " + ti(dl.nomes.length) + " - " + dl.nomes.join(", ").toUpperCase(); return true;
});
});
if (pk) pk.folhas.forEach(function (dl, el) { oj.push({ id: "corte-sanitario" + (el ? "-" + (el + 1) : ""), titulo: ti(dl.nomes.length) + " - " + dl.nomes.join(", ").toUpperCase(), tipo: "corte-sanitario", vistas: dl.itens, grupo: "esquema", ocupacao: dl.ocupacao }); });
var qk = !!pk && uj.length === 1 && (Xj || !!fj.isometricos) && (!Dc(Ki).length || !!fj.reservatorio);
if (fj.esquema && !qk && !(pk && pk.cobre)) uh(tj, gj).forEach(function (dl, el, fl) {
oj.push({ id: "esquema-vertical" + (el ? "-" + (el + 1) : ""), titulo: "ESQUEMA VERTICAL - " + (Dc(Ki).length ? "RESERVAÇÃO, BARRILETE, " : "") + "ÁGUA FRIA E ESGOTO" + (fl.length > 1 ? " (" + (el + 1) + "/" + fl.length + ")" : ""), tipo: "esquema", grupo: "esquema", colunasDe: dl });
});
if (fj.reservatorio) {
var rk = Dc(Ki).map(function (dl, el) { return { q: dl, i: el }; }).filter(function (dl) { return !Vj[dl.i] && isFinite(dl.q.x) && isFinite(dl.q.y) && isFinite(dl.q.z); });
rk.forEach(function (dl) { var el = null; try { el = pf(tj, dl.q); } catch (fl) { el = null; } dl.ligada = !!(el && el.alim && (el.alim.tubo || el.alim.dn != null)); });
zf(rj, rk, Ri.mosaico !== false && Ri.agrupar !== false).forEach(function (dl) {
oj.push({ id: "reservatorio" + (dl.is.length > 1 || dl.is[0] ? "-" + dl.is.map(function (el) { return el + 1; }).join("-") : ""), titulo: "RESERVATÓRIO - " + dl.nomes.join(" E ").toUpperCase(), tipo: "reservatorio", vistas: dl.itens, caixas: dl.nomes, grupo: "reservatorio", ocupacao: dl.ocupacao });
});
rk.forEach(function (dl) { if (!vf(rj, dl.q)) Mi.push("Reservatório " + dl.q.nome + ": a família não tem a geometria da caixa no modelo - a folha com a planta e os cortes não sai. Trocar pela caixa da biblioteca."); });
}
var sk = d("HidPressao", "./hidpressao.js");
if (fj.detalhes && sk && sk.temNoModelo && sk.temNoModelo(Ki)) oj.push({ id: "detalhe-pressurizador", titulo: "DETALHE DO PRESSURIZADOR", tipo: "pressurizador", grupo: "detalhes" });
if (fj.detalhes) { var tk = Gd(_i, Ji); if (tk.semLugar) Mi.push("Detalhe da caixa de inspeção: a peça em 1:5 não cabe nesta folha - usar A3 ou maior."); for (var uk = 0; uk < tk.paginas.length; uk++) oj.push({ id: "detalhes" + (uk ? "-" + (uk + 1) : ""), titulo: "DETALHES TÍPICOS" + (tk.paginas.length > 1 ? " (" + (uk + 1) + "/" + tk.paginas.length + ")" : ""), tipo: "detalhes", parte: uk, grupo: "detalhes" }); }
var vk = null;
if (fj.quadro) {
vk = Kd(tj);
D(vk).forEach(function (dl) { if (Yb.test(E(dl.descricao))) qj = true; if (Yb.test(E(dl.descricao))) Mi.push("PEÇA PROIBIDA no quadro de materiais: \"" + E(dl.descricao) + "\" - no esgoto a derivação de redução é junção 45° do catálogo, nunca tê de redução."); });
if (vk && vk.length) { var wk = Yd(Ri), xk = wk ? Xd(tj, vk) : Pd(tj, vk), yk = 0; xk.paginas.forEach(function (dl, el) { var fl = yk; dl.cols.forEach(function (gl) { D(gl).forEach(function (hl) { if (!hl.grupo) yk++; }); }); oj.push({ item0: fl, lq: vk, id: "quadro" + (el ? "-" + (el + 1) : ""), titulo: "QUADRO DE MATERIAIS" + (xk.paginas.length > 1 ? " (" + (el + 1) + "/" + xk.paginas.length + ")" : ""), tipo: "quadro", pagina: dl, nCol: xk.nCol, linha: xk.linha, larg: xk.larg, cartoes: wk ? xk : null, grupo: "quadro" }); }); }
else oj.push({ id: "quadro", titulo: "QUADRO DE MATERIAIS", tipo: "quadro", pagina: null, nCol: 1, grupo: "quadro" });
}
if (fj.esquema && fj.quadro) oj = xh(oj, { semEsquema: !!(pk && pk.cobre), geo: _i, cfg: Ri, rede: Vi, ix: Wi, colunas: gj, modelo: Ki, resultado: Ji, pavs: Yi }, vk, Mi);
var zk = null;
if (fj.analista && i()) {
var Ak = i().pontosUtilizacao(Ji, { nomeAp: mj, limites: Wi.pressao });
if (i().nadaVerificado(Ak)) Ak = [];
if (Ak.length && nk) zk = Ak;
else if (Ak.length && !zh(oj, Ak, _i) && !Ah(oj, Ak, _i)) { var Bk = i().paginarPontos(Ak, _i.area, b.titulo); Bk.forEach(function (dl, el) { oj.push({ id: "pressoes" + (el ? "-" + (el + 1) : ""), titulo: i().TITULO.pontos + (Bk.length > 1 ? " (" + (el + 1) + "/" + Bk.length + ")" : ""), tipo: "pressoes", linhas: dl, grupo: "pressoes" }); }); }
var Ck = h(), Dk = []; if (Ck) { try { Ck.todos(Ki.estado, Wi).forEach(function (dl) { Dk = Dk.concat(Ck.partes(dl, (_i.area.w - 34) * 75 / 1000 - 1.1)); }); } catch (dl) { Mi.push("Perfil longitudinal: " + (dl && dl.message || dl)); } }
D(i().redeExterna(Ki.estado, Wi)).concat(Dk).forEach(function (dl, el) {
var fl = i().paginarRede(dl, _i.area, b.titulo, j());
fl.forEach(function (gl) { oj.push({ id: dl.manual ? "perfil-" + E(dl.id) + (dl.parte && dl.parte.k > 1 ? "-f" + dl.parte.k : "") + (gl.k ? "-p" + (gl.k + 1) : "") : "rede-externa" + (el ? "-" + (el + 1) : "") + (gl.k ? "-p" + (gl.k + 1) : ""), titulo: (dl.manual ? "PERFIL LONGITUDINAL" : i().TITULO.rede) + (E(dl.nome) ? " - " + E(dl.nome).toUpperCase() : "") + (dl.parte ? " (" + dl.parte.k + "/" + dl.parte.n + ")" : "") + (gl.n > 1 ? " (" + (gl.k + 1) + "/" + gl.n + ")" : ""), tipo: "redeExterna", redeExt: dl, redePag: gl, grupo: "redeExterna" }); });
});
if (E(Li && Li.soPerfil)) { for (var Ek = oj.length - 1; Ek >= 0; Ek--) if (!(oj[Ek].redeExt && oj[Ek].redeExt.manual && E(oj[Ek].redeExt.id) === E(Li.soPerfil))) oj.splice(Ek, 1); zk = null; }
}
var Fk = i() ? i().nosCriticos(Ji, { colunas: gj }) : [], Gk = i() ? i().tubosQueda(Ji) : [], Hk = null;
if (i() && fj.quadro && vk && vk.length && Ri.baloesQuadro !== false) {
try { var Ik = i().numeracaoConexoes({ B: Qi, PC: z(), est: Ki.estado, aval: Ki.avaliarFam, lq: vk }); Hk = function (dl) { var el = dl && Ik.porId[dl.id]; return el ? I(el) : null; }; }
catch (dl) { Hk = null; Mi.push("Balões do isométrico: numeração do quadro indisponível (" + (dl && dl.message || dl) + ")."); }
}
oj = Oh(oj, Mi); oj = sh(oj, _i, Ri, Mi); oj = qh(oj, _i, Ri, Mi); if (bk) oj = ch(oj, _i, bk, Mi);
if (!oj.length) return { ok: false, folhas: [], avisos: Mi.concat(["Nenhum conjunto de folhas escolhido (ou nada a desenhar nos sistemas escolhidos)."]) };
if ($j && Ri.mosaico !== false && Ri.agrupar !== false) {
var Jk = Fh(_i, { tipo: "isolinha" }, Ji, hj, !!fe(Ri)); oj = Kh(oj, { refaz: $j, faixa: Jk, avisos: Mi });
oj = Jh(oj, { semEsquema: !!(pk && pk.cobre), geo: _i, refaz: $j, faixa: Jk, cx: { rede: Vi, ix: Wi, colunas: gj, pavs: Yi, modelo: Ki }, avisos: Mi });
}
if (Ri.mosaico !== false && Ri.agrupar !== false) oj = Nh(oj, _i, Ji, hj, !!fe(Ri), Mi);
var Kk = qg({ r: Ji, cfg: Ri }), Lk = fe(Ri);
if (oj.some(function (dl) { return dl._faixa && dl._faixa.semNotas; })) Kk[0].itens.push(b.notaFolhaAmbiente);
Kk.splice(0, 0, { titulo: "CONVENÇÕES", itens: wg() });
if (zk) Kk.splice(1, 0, { titulo: Fg, itens: zk.map(function (dl) { return { t: i().textoPonto(dl), cor: dl.atende === "NÃO" ? b.vermelho : i().COR_SIT[dl.cor] || null }; }) });
var Mk = yg(Ki, Vi, mj);
if (Mk.length) Kk.splice(0, 0, { titulo: b.legTab.titulo, tabela: Mk });
Kk.splice(0, 0, { titulo: b.simbLeg.titulo, cab: b.simbLeg.cab, tabela: vg() });
Kk.splice(0, 0, { titulo: b.coresSis.titulo, cab: b.coresSis.cab, tabela: b.coresSis.linhas.map(function (dl) { return [dl[0], "", dl[1]]; }) });
Kk.splice(0, 0, { titulo: "OBSERVAÇÕES", numerar: true, itens: b.observacoes.slice() });
if (E(Li && Li.soPerfil)) Kk = Kk.filter(function (dl) { return /^(OBSERVAÇÕES|NOTAS GERAIS)/.test(E(dl.titulo)); });
var Nk = Eg(_i, Kk, Ji, !!Lk);
var Ok = null;
if (Nk.saem.length && Ri.mosaico !== false && Ri.agrupar !== false) oj.forEach(function (dl, el) {
if (Ok || el === 0 || dl.geo || dl.usaColuna || !/^(esqquadro|quadro|esquema|corte-sanitario|reservatorio)$/.test(dl.tipo)) return;
var fl = Hg(_i, Nk.saem, Ji, dl, !!Lk); if (fl) { dl.notasNaColuna = fl; Ok = dl; }
});
if (Nk.saem.length && !Ok) {
var Pk = ce(Nk.saem, _i.area, f().estilo().T, f()), Qk = Ri.mosaico !== false && Ri.agrupar !== false ? Kg(oj, Nk.saem, _i, Ji, !!Lk) : null, Rk = false;
var Sk = Qk ? Qk.usos.map(function (dl) { return dl.vaga.df; }).filter(function (dl, el, fl) { return fl.indexOf(dl) === el; }).length : 0;
if (Sk && Sk <= b.compacta.notasFolhas) {
var Tk = Qk.resto.length ? ce(Qk.resto, _i.area, f().estilo().T, f()) : [];
if (Tk.length < Pk.length) {
Rk = true; Pk = Tk;
Qk.usos.forEach(function (dl) { var el = dl.vaga.df; if (dl.vaga.faixa) { el.notasNaColuna = Qk.h; el.notasBlocos = dl.blocos; } else el.notasArea = D(el.notasArea).concat([{ rect: dl.vaga.rect, blocos: dl.blocos, h: Qk.h }]); });
}
}
Pk.forEach(function (dl, el) { oj.push({ id: el ? "notas" + (el + 1) : "notas", titulo: "NOTAS GERAIS, CONVENÇÕES E NORMAS" + (Pk.length > 1 ? " (" + (el + 1) + "/" + Pk.length + ")" : ""), tipo: "notas", grupo: "notas", blocos: Pk.length > 1 || Rk ? dl : null }); });
}
$h(oj, _i, Ri, rj);
var Uk = [], Vk = [];
if (Ri.mosaico !== false && Ri.agrupar !== false) oj = wi(oj, _i.area, Yk, Zk, Mi);
if (!Lk && oj.some(function (dl) { return he(dl, lj); })) Mi.push(b.avisoSemPortal);
function Wk(dl, el) {
var fl = dl.D, gl = dl.geo, hl = null;
if (el.partes) hl = _k(dl, el);
else if (el.vistas) { dl.vistas = el.vistas; hl = bb(dl); if (el.isoFaixa) { fh(dl, { itens: [el.isoFaixa], n0: el.vistas.length }); hl.escala += " / SEM ESCALA"; }
if (el.pontos) { var il = gl.area; i().folhaPontos(Bh(dl, { x: il.x, y: il.y + el.pontosY, w: il.w, h: il.h - el.pontosY }, { titulo: i().TITULO.pontos, linhasPontos: el.pontos, colunasPontos: el.pontosCols }), j()); } }
else if (el.tipo === "incendio") hl = Xf(dl);
else if (el.tipo === "tratamento") hl = Zf(dl);
else if (el.tipo === "iso") hl = _f(dl);
else if (el.tipo === "isolinha") hl = fh(dl, el);
else if (el.tipo === "esquema" && el.pontos) {
var jl = gl.area;
hl = bg(Bh(dl, { x: jl.x, y: jl.y, w: jl.w, h: el.pontosY - b.blocoEntre }, {}));
i().folhaPontos(Bh(dl, { x: jl.x, y: jl.y + el.pontosY, w: jl.w, h: jl.h - el.pontosY }, { titulo: i().TITULO.pontos, linhasPontos: el.pontos, colunasPontos: el.pontosCols }), j());
}
else if (el.tipo === "esquema") hl = bg(dl);
else if (el.tipo === "pressoes") hl = i().folhaPontos(dl, j());
else if (el.tipo === "redeExterna") hl = i().folhaRedeExterna(dl, j());
else if (el.tipo === "quadro") {
if (el.pontos) dl.titulo = el.tituloQuadro;
hl = Zd(dl);
if (el.pontos) { var kl = gl.area; i().folhaPontos(Bh(dl, { x: kl.x, y: kl.y + el.pontosY, w: kl.w, h: kl.h - el.pontosY }, { titulo: i().TITULO.pontos, linhasPontos: el.pontos, colunasPontos: el.pontosCols }), j()); dl.titulo = el.titulo; }
}
else if (el.tipo === "esqquadro") hl = Ch(dl, el);
else if (el.tipo === "notas") hl = de(dl);
else if (el.tipo === "esquemaIso") { dl.persp = el.persp; hl = Df(dl); }
else if (el.tipo === "perspectiva") { dl.persp = el.persp; dl.raster = ef(el.persp); hl = Lf(dl); dl.raster = null; }
else if (el.tipo === "isoprancha") { dl.pv = el.pv; hl = gh(dl, el); }
else if (el.tipo === "mosaico") { dl.pv = el.pv; hl = rh(dl, el); }
else if (el.tipo === "ambientes") { dl.pv = el.pv; hl = d("HidCaderno", "./hidcaderno.js").folhaAmbientes(dl, el); }
else if (el.tipo === "pressurizador") { dl.modelo = dl.modelo || Ki; hl = d("HidPressao", "./hidpressao.js").folhaPrancha(dl); }
else hl = Hd(dl);
return hl;
}
function Xk(dl, el, fl) {
var gl = { tubos: [], cotas: [] };
var hl = dl.geo || _i; fl._kFolha = S(hl); fl._area = hl.area; var il = { D: fl, geo: hl, r: Ji, rede: Vi, ix: Wi, colunas: gj, pavs: Yi, avisos: Mi, n: el + 1, AP: Oi, titulo: dl.titulo, sis: dl.sis, trs: dl.trs, iso: dl.iso, pv: dl.pv, prims: pj, offs: Vk,
cfg: Ri, modelo: Ki, ambientes: lj, nomeAp: mj, chk: gl, cortes: dl.cortes, parte: dl.parte, colunasDe: dl.colunasDe || null, quadroPagina: dl.pagina, quadroItem0: dl.item0, quadroNCol: dl.nCol, quadroCartoes: dl.cartoes || null, quadroLinha: dl.linha, quadroLarg: dl.larg, blocosExtra: dl.blocos || Nk.saem, nosCriticos: Fk, tubosQueda: Gk, numeracaoQuadro: Hk, linhasPontos: dl.linhas, redeExt: dl.redeExt, redePag: dl.redePag, estaticaMax: i() ? i().notaEstatica(Ji) : null };
return il;
}
function Yk(dl, el, fl, gl, hl) {
var il = di(Xi), jl = Xk(dl, hl || 0, il), kl = {}, ll, ml = null, nl = Ge;
for (ll in dl) if (Object.prototype.hasOwnProperty.call(dl, ll)) kl[ll] = dl[ll];
kl.num0 = el; jl.avisos = []; jl.prims = []; jl.offs = []; jl.semLivre = true; il._nVistaRv = el; il._nBloco = fl; il._nClip = gl; Ge = dl;
try { ml = Wk(jl, kl); if (ml && il.resolverRotulos) il.resolverRotulos(jl.chk); } catch (ol) { ml = null; }
Ge = nl;
return ml ? { T: il, c: jl, res: ml, caixa: ei(il) } : null;
}
function Zk(dl) {
var el = di(Xi), fl = Xk(dl, 0, el), gl = Ge, hl = false; fl.avisos = []; fl.prims = []; fl.offs = []; Ge = dl;
try { hl = !!oi(fl, dl, 0, function (il, jl) { eh(il, jl, 1); }); } catch (il) { hl = false; }
Ge = gl; return hl;
}
function _k(dl, el) {
var fl = [], gl = [];
el.partes.forEach(function (hl) {
var il = Yk(hl.df, hl.num0, dl.D._nBloco || 0, dl.D._nClip || 0, dl.n - 1); if (!il) { dl.avisos.push("Folha " + I(dl.n) + ": " + E(hl.df.titulo) + " não pôde ser desenhada."); return; }
var jl = { x: hl.tx, y: hl.ty, w: il.caixa.x1 - il.caixa.x0, h: il.caixa.y1 - il.caixa.y0 }, kl = !il.T.s.some(function (ml) { return /^<g data-bloco=/.test(ml); }), ll = dl.D.s.length;
fi(dl.D, dl.chk, il.T, il.c.chk, 1, il.caixa.x0, il.caixa.y0, hl.tx, hl.ty);
dl.D._nBloco = il.T._nBloco; dl.D._nClip = il.T._nClip;
if (kl) { dl.D.s.splice(ll, 0, Va(dl.D, E(hl.df.tipo), il.res.escala, jl, "")); dl.D.s.push("</g>"); }
D(il.c.avisos).forEach(function (ml) { dl.avisos.push(ml); }); D(il.c.prims).forEach(function (ml) { dl.prims.push(ml); });
E(il.res.escala).split(" / ").forEach(function (ml) { if (ml && fl.indexOf(ml) < 0) fl.push(ml); }); if (il.res.naoLiberado) gl.push(il.res.naoLiberado);
});
return { escala: fl.join(" / ") || "INDICADA", naoLiberado: gl.join("  |  ") };
}
function $k(dl, el) {
var fl = gb(new Oi.Desenho(Xi, [])), gl = Xk(dl, el, fl), hl = gl.chk, il = gl.geo, jl = {};
var kl = fl.s.length; Ge = dl;
try {
jl = li(gl, dl, Wk) || Wk(gl, dl);
if (dl.detalhesNaColuna) Hd(Bh(gl, dl.rectColuna, { titulo: "DETALHES TÍPICOS", parte: 0, cabecalho: true }));
D(dl.notasArea).forEach(function (ll) { var ml = Xi.T; Sg(fl, Oi, ll.blocos, ll.rect.x, ll.rect.y, ll.rect.w, ll.h, ml.quadro * b.tituloQuadro, ll.rect.y + ll.rect.h); });
if (jl && fl.s.length > kl && !fl.s.slice(kl).some(function (ll) { return /^<g data-bloco=/.test(ll); })) {
fl.s.splice(kl, 0, Va(fl, E(dl.tipo) || "vista", jl.escala, il.area, dl.persp && dl.persp.chave ? dl.persp.chave : "")); fl.s.push("</g>");
D(fl._rot).forEach(function (ll) { if (ll.i >= kl) ll.i++; });
D(fl._grp).forEach(function (ll) { if (ll.s >= kl) { ll.s++; ll.s1++; } ll.ch.forEach(function (ml) { if (ml.s >= kl) ml.s++; }); });
}
} catch (ll) { Mi.push("Folha " + I(el + 1) + " (" + dl.titulo + "): " + (ll && ll.message ? ll.message : String(ll))); fl.texto(_i.area.x + b.erroX, _i.area.y + b.erroY, "ERRO AO DESENHAR ESTA FOLHA - ver avisos", Xi.T.titulo, { cor: b.vermelho }); }
if (!jl) { Mi.push("Folha " + I(el + 1) + " (" + dl.titulo + "): nada a desenhar (sem colunas de AF nem tubos de queda); folha mantida vazia."); jl = {}; fl.texto(_i.area.x + b.erroX, _i.area.y + b.vazioY, "Sem colunas de água fria nem tubos de queda no modelo.", Xi.T.nota, { cor: b.vermelho }); }
Uk.push({ def: dl, D: fl, escala: jl.escala || "INDICADA", rotulo: I(el + 1), chk: hl, geo: il, naoLib: E(jl && jl.naoLiberado) });
}
function al() {
var dl = D(Ji.avisos).filter(function (yl) { return yl && yl.gravidade === "erro"; }), el = !!(Ji.fixture || dl.length), fl = E(Li.descricaoRevisao) || Ri.descricaoRevisao;
if (el && fl === ye().descricaoRevisao) fl = fl.replace(/\s*-\s*PROJETO EXECUTIVO$/, "");
var gl = [["OBRA", Li.obra], ["PROPRIETÁRIO", Li.proprietario], ["LOCAL", Li.local], ["RESPONSÁVEL TÉCNICO", Li.responsavel]].filter(function (yl) { return !E(yl[1]).trim(); }).map(function (yl) { return yl[0]; });
if (gl.length) Mi.push("Carimbo sem " + gl.join(", ") + ": preencher os dados da obra antes de emitir.");
if (el) Mi.push("Cálculo com erro pendente" + (dl.length ? ": " + dl.length + " item(ns) para o calculista conferir antes de emitir" : "") + ". Não sai escrito nas pranchas.");
dl.forEach(function (yl) { Mi.push("Erro de cálculo: " + E(yl.texto)); });
var hl = Li.empresa, il = hl && typeof hl === "object" ? hl : null, jl = jj.replace(/^R/i, "") || "00";
var kl = {};
Uk.forEach(function (yl) {
var zl = yl.def.id, Al = 2; while (kl[zl]) zl = yl.def.id + "-p" + (Al++);
kl[zl] = 1;
if (zl !== yl.def.id) { var Bl = {}; Object.keys(yl.def).forEach(function (Cl) { Bl[Cl] = yl.def[Cl]; }); Bl.id = zl; yl.def = Bl; }
});
var ll = Ni.normalizar({ id: "hidpranchas", nome: "Projeto hidrossanitário", formato: Zi, orientacao: "paisagem", origem: "hidro",
carimbo: { modelo: "RA", empresa: il ? "" : E(hl), responsavel: E(Li.responsavel), registro: E(Li.registro), titulo: E(Li.tituloProfissional),
obra: E(Li.obra), proprietario: E(Li.proprietario), contratante: E(Li.contratante), local: E(Li.local),
codigo: ij, data: kj, revisoes: D(Li.revisoesAnteriores).map(function (yl) { return [E(yl[0]), E(yl[1]), E(yl[2])]; }).concat([[jl, fl, kj]]) },
folhas: Uk.map(function (yl, zl) { return { id: yl.def.id, n: zl + 1, conteudo: yl.def.titulo, escala: yl.escala, numero: hj + "-" + yl.rotulo }; }) });
var ml = Uk.length, nl = { folhas: [], sobreposicoes: 0, rotuloTubo: 0, rotuloCota: 0 }, ol = null;
Uk.forEach(function (yl) { if ((yl.def.tipo === "notas" || yl.def.notasNaColuna || yl.def.notasArea) && ol == null) ol = hj + "-" + yl.rotulo; });
var pl = null, ql = [];
Uk.forEach(function (yl) {
var zl = yl.def.tipo === "notas" && yl.def.blocos ? yl.def.blocos : D(yl.def.notasBlocos); D(yl.def.notasArea).forEach(function (Al) { zl = zl.concat(Al.blocos); }); if (!zl.length) return;
pl = pl || {}; ql.push(hj + "-" + yl.rotulo); zl.forEach(function (Al) { pl[Al.titulo] = hj + "-" + yl.rotulo; });
});
var rl = (function () { var yl = [], zl = []; D(Vi.trechos).forEach(function (Al) { if (Al.sistema === "incendio") return; yl.push(Al.p1.x, Al.p2.x); zl.push(Al.p1.z, Al.p2.z); }); return yl.length ? { x0: Math.min.apply(null, yl), x1: Math.max.apply(null, yl), z0: Math.min.apply(null, zl), z1: Math.max.apply(null, zl) } : null; })();
var sl = { c0: tj, casa: rl, nAmb: D(lj).length, pecaProibida: qj }, tl = [];
var ul = Uk.map(function (yl, zl) {
var Al = yl.geo || _i, Bl = Ng(Al === _i ? Nk : Eg(Al, Kk, Ji, !!Lk), zl, yl.def), Cl = yl.D, Dl = ll.folhas[zl], El = Al.papel.w, Fl = Al.papel.h, Gl = Al.moldura, Hl = gb(new Oi.Desenho(Xi, null));
if (Cl.resolverRotulos) nl.rotulosMovidos = (nl.rotulosMovidos || 0) + Cl.resolverRotulos(yl.chk);
var Il = Cl.svg(), Jl = Il, Kl = Sh(yl.def, Il, Al, sl), Ll = Kl.problemas.filter(function (am) { return am.marca; }).map(function (am) { return am.texto; });
tl.push({ numero: hj + "-" + yl.rotulo, titulo: yl.def.titulo, tipo: yl.def.tipo, ocupacao: Kl.ocupacao, oculto: Kl.oculto, problemas: Kl.problemas });
Kl.problemas.forEach(function (am) { Mi.push("Auditor da folha " + hj + "-" + yl.rotulo + ": " + am.texto + (am.marca ? " - conferir antes de emitir." : ".")); });
Hl.ret(Gl.x, Gl.y, Gl.w, Gl.h, "HID-MOLDURA"); Y(Hl, Al);
var Ml = [el ? b.conferir.erroCalc : "", yl.naoLib, Ll.length ? b.conferir.auditoria + Ll.join("; ").toUpperCase() : ""].filter(Boolean).join("  |  ");
var Nl = Lk ? he(yl.def, lj) : null, Ol = Nl ? ge(Lk, Nl.ids) : Lk;
if (!Rg(Hl, Al, Bl, { qr: Ol, qrAmb: Nl ? Nl.nomes : null, folhaNotas: ol, mapaNotas: pl, folhasNotas: ql, numero: hj + "-" + yl.rotulo, titulosFicam: Nk.ficam.map(function (am) { return am.titulo; }), folhaRef: hj + "-" + Uk[0].rotulo, folhaDef: yl.def, primeira: zl === 0, r: Ji }) && zl === 0) Mi.push("Legenda e notas não cabem na coluna com a letra mínima do padrão: conferir.");
Oi.carimbo(Hl, ll, Dl, Al, il, Li.logo || null, yl.rotulo + "/" + I(ml));
var Pl = hj + "-" + yl.rotulo;
var Ql = v(), Rl = !!(Ql && Fe && Object.keys(Fe.vistas).length), Sl = Hl.svg();
if (Rl) {
var Tl = [], Ul = []; Jl = Ql.aplicarSvg(Il, Fe, Tl, Ul);
Ul.forEach(function (am) { Mi.push("Folha " + Pl + ": pelo ajuste manual, \"" + am.nome + "\" está por cima de \"" + am.com + "\" - conferir antes de emitir."); });
Tl.forEach(function (am) { Mi.push("Folha " + Pl + ": o ajuste manual que movia \"" + am.nome + "\" fazia a vista cobrir \"" + am.com + "\"; ela saiu na posição automática (o ajuste continua guardado; no editor, \"Voltar ao automático\" apaga)."); });
}
var Vl = function (am) { return String(am).replace(/ font-weight="bold"/g, ""); };
var Wl = function (am) { am = Vl(am); return '<svg xmlns="http://www.w3.org/2000/svg" width="' + G(El) + 'mm" height="' + G(Fl) + 'mm" viewBox="0 0 ' + G(El) + " " + G(Fl) + '" font-family="' + P + '" data-folha="' + H(yl.def.id) + '" data-numero="' + H(Pl) + '"' + (Ol ? ' data-qr="' + H(Ol) + '"' + (Nl ? ' data-qr-ambiente="' + H(Nl.ids.join(b.qrSep)) + '"' : "") : "") + '>' +
"<title>" + H(Pl + " - " + yl.def.titulo + " - " + jj) + "</title>" +
'<rect x="0" y="0" width="' + G(El) + '" height="' + G(Fl) + '" fill="#fff"/>' + '<g data-corpo="1">' + am + "</g>" + '<g data-folha-moldura="1">' + Sl + "</g></svg>"; };
var Xl = Wl(Jl), Yl = Jl === Il ? Xl : Wl(Il);
var Zl = Cl.caixas || [], _l = Oi.sobreposicoes(Zl), $l = le(Zl, yl.chk);
nl.folhas.push({ numero: Pl, tipo: yl.def.tipo, textos: Zl.length, sobreposicoes: _l.length, pares: _l.slice(0, b.parEx), rotuloTubo: $l.rotuloTubo.length, rotuloCota: $l.rotuloCota.length, chamadaTexto: $l.chamadaTexto.length, chamadasConferidas: D(yl.chk && yl.chk.chamadas).length, exTubo: $l.rotuloTubo.slice(0, b.parEx), exCota: $l.rotuloCota.slice(0, b.parEx) });
nl.sobreposicoes += _l.length; nl.rotuloTubo += $l.rotuloTubo.length; nl.rotuloCota += $l.rotuloCota.length; nl.chamadaTexto = (nl.chamadaTexto || 0) + $l.chamadaTexto.length; nl.chamadasConferidas = (nl.chamadasConferidas || 0) + D(yl.chk && yl.chk.chamadas).length; nl.chamadasOmitidas = (nl.chamadasOmitidas || 0) + ((yl.chk && yl.chk.chamadasOmitidas) || 0);
if (_l.length) Mi.push("Folha " + Pl + ": " + _l.length + " par(es) de textos sobrepostos (ex.: " + _l.slice(0, b.parAviso).map(function (am) { return am[0] + " x " + am[1]; }).join("; ") + ").");
if ($l.rotuloTubo.length) Mi.push("Folha " + Pl + ": " + $l.rotuloTubo.length + " rótulo(s) sobre tubo (ex.: " + $l.rotuloTubo.slice(0, b.parAviso).map(function (am) { return am[0]; }).join("; ") + ").");
if ($l.chamadaTexto.length) Mi.push("Folha " + Pl + ": " + $l.chamadaTexto.length + " linha(s) de chamada cruzando texto (ex.: " + $l.chamadaTexto.slice(0, b.parAviso).map(function (am) { return am[0]; }).join("; ") + ").");
if ($l.rotuloCota.length) Mi.push("Folha " + Pl + ": " + $l.rotuloCota.length + " rótulo(s) sobre cota (ex.: " + $l.rotuloCota.slice(0, b.parAviso).map(function (am) { return am[0]; }).join("; ") + ").");
return { id: yl.def.id, rotulo: yl.rotulo, numero: Pl, titulo: yl.def.titulo, ambIds: D(yl.def.ambientes).map(function (am) { return am && am.id; }).concat(yl.def.ambiente ? [yl.def.ambiente] : []),
ambGrupos: D(yl.def.ambientes).map(function (am, bm) { return am && D(yl.def.grupos)[bm] ? E(am.id) + "|" + yl.def.grupos[bm] : null; }).filter(Boolean), tipo: yl.def.tipo, grupo: yl.def.grupo, formato: yl.def.geo ? Ri.isoFormato : Zi, escala: yl.escala, svg: Xl, areaDes: yl.geo.area, caixasTexto: Zl,
naoLiberado: Ml, qr: Ol || "", qrAmbientes: Nl ? Nl.ids : [], vistas: D(yl.def.vistas).map(function (am) { return am.titulo; }), trechos: Object.keys(yl.D._vistos || {}), ocupacao: yl.def.ocupacao == null ? null : Math.round(yl.def.ocupacao * 100) / 100,
svgBase: Yl, editaveis: Ql ? Ql.blocosDoSvg(Il) : [], ajustada: Xl !== Yl };
});
ul.forEach(function (yl) { if (/NaN|undefined/.test(yl.svg.replace(/data:image\/[^"']+/g, ""))) Mi.push("Folha " + yl.numero + ": há valor inválido (NaN/undefined) no desenho."); });
var vl = (function () {
var yl = tl.filter(function (Al) { return Al.ocupacao != null; }), zl = tl.filter(function (Al) { return Al.oculto != null; });
return { folhas: tl, nFolhas: tl.length, ocupacaoMedia: yl.length ? yl.reduce(function (Al, Bl) { return Al + Bl.ocupacao; }, 0) / yl.length : null, ocultoMedio: zl.length ? zl.reduce(function (Al, Bl) { return Al + Bl.oculto; }, 0) / zl.length : null,
vazias: tl.filter(function (Al) { return Al.problemas.some(function (Bl) { return Bl.codigo === "QUASE_VAZIA"; }); }).length, reprovadas: tl.filter(function (Al) { return Al.problemas.some(function (Bl) { return Bl.marca; }); }).length };
})();
var wl = We || {}, xl = He; Ve = null; We = null; Sd = null; Xe = null; Fe = null; Ge = null; He = {};
ic(ul); $b = [];
fc(ul); ac = {};
return { ok: true, folhas: ul, avisos: Mi, confirmar: og(Ji), verificacao: nl, isometricos: _j.desenhos, fixture: !!Ji.fixture, config: Ri, ambientes: lj, prefixo: hj, revisao: jj, imagensPorChave: wl, vistasModelo: xl, auditoria: vl, liberado: vl.reprovadas === 0 && !el };
}
function bl() { var dl = 0; oj.forEach(function (el) { D(el.vistas).forEach(function (fl) { if (fl.ref && fl.ref.g === "planta" && (!dl || fl.ref.e < dl)) dl = fl.ref.e; }); }); return dl || null; }
function cl() { Ve = null; We = null; Sd = null; Xe = null; Fe = null; Ge = null; He = {}; $b = []; ac = {}; }
if (Li._passos) return { passos: true, n: oj.length, titulo: function (dl) { return E(oj[dl] && oj[dl].titulo); }, passo: function (dl) { $k(oj[dl], dl); }, concluir: al, escalaPlanta: bl, largar: cl };
oj.forEach($k);
return al();
}
function zi(Ji, Ki, Li, Mi, Ni) {
var Oi = b.passos, Pi = function (Qi, Ri) { if (typeof Mi === "function") { try { Mi(Qi, Ri); } catch (Si) { } } };
Ni = Ni || function (Qi) { setTimeout(Qi, 0); };
return new Promise(function (Qi, Ri) {
Pi(Oi.inicio, "Preparando plantas, cortes e isométricos");
Ni(function () {
var Si = {}, Ti = null; for (var Ui in Li) if (Object.prototype.hasOwnProperty.call(Li, Ui)) Si[Ui] = Li[Ui]; Si._passos = true;
try { Ti = yi(Ji, Ki, Si); } catch (Wi) { Ri(Wi); return; }
if (!Ti || !Ti.passos) { Qi(Ti); return; }
var Vi = 0;
(function Wi() {
if (Vi >= Ti.n) { Pi(Oi.fim, "Conferindo as folhas e montando o carimbo"); Ni(function () { try { Qi(Ti.concluir()); } catch (Xi) { Ri(Xi); } }); return; }
Pi(Oi.preparo + (Oi.fim - Oi.preparo) * Vi / Ti.n, "Folha " + (Vi + 1) + " de " + Ti.n + ": " + Ti.titulo(Vi));
Ni(function () { try { Ti.passo(Vi); } catch (Xi) { Ri(Xi); return; } Vi++; Wi(); });
})();
});
});
}
function Ai(Ji, Ki, Li) {
var Mi = {}, Ni; for (Ni in Li) if (Object.prototype.hasOwnProperty.call(Li, Ni)) Mi[Ni] = Li[Ni];
Mi.escala = "auto"; Mi._passos = true; Mi.foto3d = undefined;
var Oi = yi(Ji, Ki, Mi); if (!Oi || !Oi.passos) return null;
var Pi = Oi.escalaPlanta(); Oi.largar(); return Pi;
}
function Bi(Ji, Ki, Li) {
var Mi = Ki.filter(function (Qi) { return Qi.vertical; }), Ni = [], Oi = Ji.K;
Mi.forEach(function (Qi) {
var Ri = null; Ni.forEach(function (Si) { if (!Ri && Math.abs(Si.x - Qi.p1.x) < Oi.tolNo_m && Math.abs(Si.z - Qi.p1.z) < Oi.tolNo_m) Ri = Si; });
if (!Ri) { Ri = { ids: [], x: Qi.p1.x, z: Qi.p1.z, L: 0 }; Ni.push(Ri); }
Ri.ids.push(Qi.id); Ri.L += Math.abs(Qi.p2.y - Qi.p1.y);
});
var Pi = F(Li && Li.colunaMinima_m, Oi.colunaMin_m);
return Ji.colunasAF ? Ji.colunasAF(Ki, Pi) : {};
}
function Ci(Ji, Ki) {
if (!Ji || !Ji.ok) return null;
if (Ki === "svg") return Ji.folhas.map(function (Mi) { return { nome: Mi.numero + " " + Mi.titulo + ".svg", svg: Mi.svg }; });
if (Ki === "pdf") { var Li = u(); return Li ? Li.pdf(Ji.folhas.map(function (Mi) { return Mi.svg; }), { titulo: "Projeto hidrossanitário", imagensPorChave: Ji.imagensPorChave || {} }) : null; }
if (Ki === "dxf") return re(Ji);
return null;
}
function Di(Ji, Ki, Li, Mi) {
Li = Li || {};
var Ni = e(), Oi = f(), Pi = g(), Qi = n(), Ri = ze(Li);
var Si = Qb(Qi.rede(Ki.estado, Ki.avaliarFam)), Ti = Pi.indicesResultado(Ji), Ui = [];
var Vi = D(Li.pavimentos).filter(function (Zi) { return Zi && isFinite(+Zi.cota); }).map(function (Zi) { return { nome: E(Zi.nome), cota: +Zi.cota }; }).sort(function (Zi, _i) { return Zi.cota - _i.cota; });
if (!Vi.length) Vi = [{ nome: "PISO", cota: 0 }];
Vi.forEach(function (Zi, _i) { Zi.topo = _i + 1 < Vi.length ? Vi[_i + 1].cota : Infinity; Zi.base = _i ? Zi.cota - b.cortePiso : -Infinity; Zi.sup = _i + 1 < Vi.length ? Vi[_i + 1].cota - b.cortePiso : Infinity; });
var Wi = X(Ni, Mi || "A3");
var Xi = Bi(Pi, D(Si.trechos).filter(function (Zi) { return Zi.sistema === "agua_fria"; }), Li);
k(Ki, Xi, Ti);
var Yi = D(Li.ambientes).length ? Li.ambientes : mc(Ki.estado, Vi);
return { cfg: Ri, rede: Si, ix: Ti, pavs: Vi, geo: Wi, colunas: Xi, ambientes: Yi, nomeAp: Kb(Ki.estado), avisos: Ui, prims: [], modelo: Ki, r: Ji, AP: Oi, E: Z() };
}
function Ei(Ji, Ki, Li) { var Mi = Xe; Xe = Ye(Ji, Ki, Li || {}); try { return { convencoes: wg(), balao: tg(), temBalao: Ze("balao") }; } finally { Xe = Mi; } }
var Fi = { pegadaRegistros: Qa, conexoesDaElevacao: yc, simbElevacao: zc, marcarVistos: $, caixaDoSvg: ih, caixaAcima: Ma, foraDaPlanta: Na, limitesIso: Kf, textoPressao: s, marcarSemLigacao: jc, ambienteQuer: kc, geoHid: X, marcasDobra: Y, tubosDoComodo: Ie, pecasDoComodo: Je, caixaCom: Ke, linhasEspeciais: Bb, volumeParede: ua, destinosIso: Hf, tagsColunaIso: Jf, quebrarNota: U, blocoRemissao: Pg, tituloRemissao: Og, letraNotas: be, paginarNotas: ce, escadaNotas: ae, tituloVistaRv: W, escalaRv: Q, simboloLoucaPlanta: qa, envolventeLocal: pa, linhasFamilia: la, legLinhas: ig, siglaLeg: hg, medirLegenda: jg, contornoUniao: Ca, recorteAmp: ya, convencoesTeste: Ei, etiquetasDoPav: Ia, cotasFundoDoPav: Ja, vistasDoPav: Ga, paginarQuadro: Pd, largurasQuadro: Od, juntarEsquemaQuadro: xh, letraQuadro: Nd, auditarFolha: Sh, ocupacaoSvg: jh, caixaDoSvg: ih, gradeMosaico: mh, escalaCelula: lh, montarMosaicos: qh, juntarPoucoOcupadas: sh, tirarDuplicadas: Oh, ocultoDaVista: Rh, setFoto3d: function (Ji) { Ve = typeof Ji === "function" ? Ji : null; }, oclusaoVista: Qe, vistaDuasParedes: Se, vistaAuto: Re, trechosDaVista: Me, pavsEfetivos: Rb, pavsDosAmbientes: Sb, pavDoAmbiente: Ob, ambienteMolhado: Tb, ambienteDoPav: Ub, perspVazia: Vb, plantaComConteudo: Wb, assinaturaCorte: Xb, PROIBIDA_QUADRO: Yb, clipSegCaixa: nf, produtoDoAcessorio: Ff, setPosicionador: function (Ji) { lb = !!Ji; }, posicionador: ob, caixaLivre: kb, blocoVista: Wa, soHidro: Id, linhasQuadro: Kd, K2: b, volumesLoucas: ta, isoReferencia: Ef, nomeAparelhoFn: Kb, linhasLegendaPontos: yg, medirTabela: Bg, desenharQr: ee, portalDe: fe, linkAmbientes: ge, rotuloQrAmb: ie, rasterDe: ef, fotoPlanta: bf, paredesDoPav: db, ctxBase: Di, estilo: Z, marcarCamadas: gb, perspectivaDe: Te, folhaPerspectiva: Lf, formasDe: Fb, formasPlanta: Cb, plantaPrim: ga, desenhar: aa,
bordasTubo: Eb, obstaculosFormas: Db, deTubo: Ya, listasArq: tb, arqDaFoto: wb, fundoArquitetura: xb, trechosDoPav: ea, poliCheio: fb, br: J, larg: L, larguraNota: T, n: G, dois: I, esc: H,
CAMADA_SIS: O, NOME_SIS: M, NOME_SIS_Q: Md, ORD_SIS_P: Sf, notasDe: qg, legendaItens: eg, simboloLeg: ng, nomeFamilia: Uf, rotuloPecaPlanta: Gb,
paredesDoPav: db, paredesHidraulicas: wc, donoDaPeca: uc, tubosDosPontos: vc, RE_CAIXA_REDE: tc, cotasFundoDoPav: Ja, regiaoDaPlanta: za, referenciaElev: cc, chaveElev: bc, desenhoCorte: Ac, cadeiasElevacao: Za, recortaEixo: Ce, linhasLoucas: wa, ehLoucaDe: va, redeDoHidro: Qb, famForaDoGrupo: ma, APARELHO_RE: Lb, caixasReais: Dc, barrileteDaCaixa: mf, dnRotulo: q, gruposRotulo: fa, iconePeca: Ld, conferirFolha: le, hoje: K, FONTE: P, PAD: t, dist3d: Tf };
function Gi(Ji, Ki) {
Ki = Ki || {};
var Li = Ed.filter(function (Ti) { return Ti.id === Ji; })[0], Mi = f(); if (!Li || !Mi) return null;
var Ni = Xe, Oi = Sd, Pi = We;
Xe = null; Sd = Ki.icones || null; We = null;
try {
var Qi = { x: 0, y: 0, w: F(Ki.w, 150), h: F(Ki.h, 165) }, Ri = gb(new Mi.Desenho(Z(), [])); Ri._area = Qi;
var Si = { D: Ri, geo: { area: Qi }, r: Ki.resultado || {}, modelo: Ki.modelo || {}, colunas: {}, parte: 0, titulo: Li.titulo, AP: Mi, so: Ji, cfg: ye(), ambientes: [], avisos: [], prims: [] };
Hd(Si);
return { id: Ji, titulo: Li.titulo, svg: Ri.s.join(""), w: Qi.w, h: Qi.h, imagens: We };
} finally { Xe = Ni; Sd = Oi; We = Pi; }
}
function Hi(Ji) {
var Ki = f(); if (!Ki) return null;
var Li = gb(new Ki.Desenho(Z(), [])); ng(Li, Ji, 0, 0);
return Li.s.length ? Li.s.join("") : null;
}
var Ii = { listaConfirmar: og, simboloAvulso: Hi, detalheAvulso: Gi, PAINEIS_DETALHE: Ed.map(function (Ji) { return { id: Ji.id, titulo: Ji.titulo }; }), FIGURAS: bd, gerarPassos: zi, escalaAutomatica: Ai, folhaPiscina: Rf, temPiscina: Mf, PSC: c, _int: Fi, VERSAO: 2, K2: b, gerar: yi, exportar: Ci, estilo: Z, trechosDoPav: ea,
configPadrao: ye, normalizarConfig: ze, ambientesAuto: mc, ambientesDeChamadas: Zb, ambienteQuer: kc, paraDxf: re, conferirFolha: le, rotearChamada: me,
CONJUNTOS: te, ROTULO_CONJUNTO: ue, SISTEMAS_FOLHA: ve, FORMATOS: we, _segQuad: je, _aciDe: oe, _linhasQuadro: Kd };
a.HidPranchas = Ii;
if (typeof module !== "undefined" && module.exports) module.exports = Ii;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
