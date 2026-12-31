/*RA:10823496c30e6a497ae69bb6f9dfcd88:d227de416d3230fd92d04aa7cc35acf1*/
(function (a) {
"use strict";
function b(Y, Z) { if (a[Y]) return a[Y]; if (typeof require === "function") { try { return require(Z); } catch (_) {} } return null; }
function c() { return b("MetalProntas", "./metalprontas.js"); }
function d(Y, Z) { if (Y == null || Y === "") return Z; var _ = Number(String(Y).replace(",", ".")); return isFinite(_) ? _ : Z; }
function e(Y) { return Math.round(Y * 1e3) / 1e3; }
function f(Y) { return Math.round(Y * 1e4) / 1e4; }
function g(Y, Z) { Z = Z == null ? 2 : Z; return (Math.round(d(Y, 0) * Math.pow(10, Z)) / Math.pow(10, Z)).toFixed(Z).replace(".", ","); }
function h(Y) { return Array.isArray(Y) ? Y : []; }
function i(Y) { return Y == null ? Y : JSON.parse(JSON.stringify(Y)); }
function j(Y, Z) { return Math.sqrt(Y * Y + Z * Z); }
function k(Y, Z) { return Y[0] * Z[0] + Y[1] * Z[1]; }
function l(Y, Z, _, $) {
var aa = [Z[0] - Y[0], Z[1] - Y[1], Z[2] - Y[2]], ba = [$[0] - _[0], $[1] - _[1], $[2] - _[2]], ca = [Y[0] - _[0], Y[1] - _[1], Y[2] - _[2]];
function da(pa, qa) { return pa[0] * qa[0] + pa[1] * qa[1] + pa[2] * qa[2]; }
var ea = da(aa, aa), fa = da(ba, ba), ga = da(ba, ca), ha, ia, ja = da(aa, ca), ka = da(aa, ba), la = ea * fa - ka * ka;
ha = la > 1e-12 ? Math.max(0, Math.min(1, (ka * ga - ja * fa) / la)) : 0;
ia = fa > 1e-12 ? (ka * ha + ga) / fa : 0;
if (ia < 0) { ia = 0; ha = ea > 1e-12 ? Math.max(0, Math.min(1, -ja / ea)) : 0; } else if (ia > 1) { ia = 1; ha = ea > 1e-12 ? Math.max(0, Math.min(1, (ka - ja) / ea)) : 0; }
var ma = Y[0] + aa[0] * ha - (_[0] + ba[0] * ia), na = Y[1] + aa[1] * ha - (_[1] + ba[1] * ia), oa = Y[2] + aa[2] * ha - (_[2] + ba[2] * ia);
return Math.sqrt(ma * ma + na * na + oa * oa);
}
var m = Math.PI / 180;
var n = {
F01: { rotulo: "NR-18 (texto 2026, Portaria MTE 836/2026)", classe: "primaria", url: "https://www.gov.br/trabalho-e-emprego/pt-br/acesso-a-informacao/participacao-social/conselhos-e-orgaos-colegiados/comissao-tripartite-partitaria-permanente/normas-regulamentadora/normas-regulamentadoras-vigentes/NR18atualizada2026I.pdf" },
F04: { rotulo: "Orguel/Mecan — Ficha técnica do andaime fachadeiro (ago/2020)", classe: "primaria", url: "https://orguel.com.br/wp-content/uploads/2022/06/Ficha-Tecnica-Fachadeiro.pdf" },
F05: { rotulo: "Orguel/Mecan — Catálogo Mecanflex (jul/2019)", classe: "primaria", url: "https://orguel.com.br/wp-content/uploads/2022/06/Catalogo-Mecanflex-2019.pdf" },
F06: { rotulo: "Layher — Catálogo Allround ESP 2024 (edição do Peru)", classe: "primaria", url: "https://layher.pe/wp-content/uploads/2026/04/CatalogoAllround-ESP2024-1.pdf" },
F07: { rotulo: "Andasa — Tubo equipado (AECweb)", classe: "primaria", url: "https://www.aecweb.com.br/produto/tubo-equipado/125214" },
F08: { rotulo: "Andasa — Acessórios para andaimes (AECweb)", classe: "primaria", url: "https://www.aecweb.com.br/produto/acessorios-para-andaimes-andasa/125217" },
F11: { rotulo: "Brastub — Braçadeira fixa (AECweb)", classe: "primaria", url: "https://www.aecweb.com.br/produto/bracadeira-fixa/43112" },
F12: { rotulo: "Brastub — Braçadeira giratória (AECweb)", classe: "primaria", url: "https://www.aecweb.com.br/produto/bracadeira-giratoria/43113" },
F13: { rotulo: "Brastub — Placa base ajustável (AECweb)", classe: "primaria", url: "https://www.aecweb.com.br/produto/placa-base-ajustavel/43114" },
F14: { rotulo: "Brastub — Placa base fixa (AECweb)", classe: "primaria", url: "https://www.aecweb.com.br/produto/placa-base-fixa/43115" },
F21: { rotulo: "Doughty Engineering (UK) — T25000 Sleeve Coupler", classe: "primaria", url: "https://www.doughty-engineering.co.uk/wp-content/uploads/Data-Sheets-PDF/T25000-Data-Sheet.pdf" },
F22: { rotulo: "HSA Irlanda — Code of Practice for Access and Working Scaffolds (2007)", classe: "primaria", url: "https://consultation.hsa.ie/general-applications/20071211ScaffoldingCOP06.pdf" },
F24: { rotulo: "squote.app — Independent tied scaffold (TG20; fonte secundária)", classe: "secundaria", url: "https://squote.app/knowledge/scaffolding/independent-tied-scaffold" },
R1: { rotulo: "Apostilas de treinamento de montador e material de cálculo de empresa de andaimes (fonte secundária, 26/10/2026)", classe: "secundaria", url: null },
R2: { rotulo: "ABNT NBR 6494:1990 — Segurança nos andaimes (exemplar NÃO licenciado: só valores com o item; conferir no exemplar licenciado)", classe: "secundaria", url: null, exemplarLicenciado: false },
F28: { rotulo: "Legisweb — NR-34, item 34.11 (fonte secundária)", classe: "secundaria", url: "https://www.legisweb.com.br/legislacao/?id=313454" }
};
var o = {
FONTES: n,
tubo: { cat: "HSS48.3X3.0", Dmm: 48.3, paredeNominalMm: 3.0, fonteId: "F07", kgmLista: 3.70, kgmListaFonteId: "R1", paredeMinMm: 2.65, diametroMinMm: 42.2, obs: "Ø 48,3 mm. Na LISTA DE LOCAÇÃO o peso é 3,70 kg/m (valor de mercado, apostila); o kg/m do perfil (PerfisAco) fica para a massa do BIM. NBR 6494 4.5.5: parede ≥ 2,65 mm e Ø ≥ 42,2 mm." },
comprPranchaMadeira: [1.0, 1.5, 2.0, 2.5, 3.0, 3.5],
comprPisoMetalico: [2.05],
pecas: {
bracFixa: { nome: "Braçadeira fixa", nomeLocacao: "Abraçadeira Fixa", peca: "Abraçadeira Fixa", descricao: "Liga dois tubos em ângulo reto (travessa × montante, transversal × travessa, guarda-corpo × montante, ancoragem). Aço mola forjado.", un: "pç", pesoKg: 1.24, cargaKN: 8, fonteId: "F11", confirmarRT: true, obs: "o portal do fabricante mostra 1,24 kg também para a giratória; manual de outro fabricante de multidirecional (2016) lista 1,1 kg — fica o maior (peso a içar)" },
bracGiratoria: { nome: "Braçadeira giratória", nomeLocacao: "Abraçadeira Giratória", peca: "Abraçadeira Giratória", descricao: "Liga dois tubos em qualquer ângulo (diagonais de contraventamento).", un: "pç", pesoKg: 1.24, cargaKN: 6, fonteId: "F12", confirmarRT: true, obs: "peso igual ao da fixa no portal; manual de outro fabricante (2016) lista 1,2 kg — fica o maior (peso a içar)" },
luva: { nome: "Luva de emenda", nomeLocacao: "Luva", peca: "Luva", descricao: "Abraçadeira de emenda externa: liga dois tubos ponta a ponta.", un: "pç", pesoKg: 0.5, fonteId: "F21", confirmarRT: true, obs: "peso de ficha de fabricante do Reino Unido (Doughty) — confirmar com a locadora" },
baseRegulavel: { nome: "Base regulável", nomeLocacao: "Base Regulável", peca: "Base Regulável", descricao: "Placa 120 × 120 com haste rosqueada para nivelar o montante (NR-18 18.12.13).", un: "pç", pesoKg: 1.24, h: 0.10, fonteId: "F13", confirmarRT: true, obs: "peso da ficha Brastub (placa base ajustável); curso da haste sem fonte: parâmetro cursoBase" },
baseFixa: { nome: "Base fixa", nomeLocacao: "Base Sapata", peca: "Base Sapata", descricao: "Placa de apoio fixa do montante.", un: "pç", pesoKg: 1.05, h: 0.10, fonteId: "F14", confirmarRT: true, obs: "dimensões Andasa (F08); peso da placa 8 × 120 × 120 Brastub (F14)" },
rodizio: { nome: "Rodízio", nomeLocacao: "Rodízio", peca: "Rodízio", descricao: "Rodízio com travas contra deslocamento acidental (NR-18 18.12.16). Proibido deslocar com trabalhadores (18.12.17).", un: "pç", pesoKg: 2.5, h: 0.345, fonteId: "F04", confirmarRT: true, obs: "rodízio simples Orguel ø150 × 345 mm, 2,5 kg" },
pranchaMadeira: { nome: "Pranchão de madeira", nomeLocacao: "Pranchão de Madeira", peca: "Pranchão de Madeira", descricao: "Forração do piso de trabalho: completa, antiderrapante, travada (NR-18 18.12.5; NBR 6494 3.1.8). Pinho 1½\" × 12\".", un: "pç", largura: 0.30, esp: 0.038, pesoPorM: 9, fonteId: "R1", confirmarRT: true, obs: "0,30 × 0,038 m (1½\" × 12\", mercado brasileiro) e 9 kg/m: apostilas de montador, que citam a NR-34.11.13.1 (naval: referência). Balanço além do apoio ≤ 0,20 m e flecha ≤ L/200 são regra da NBR 6494 (3.1.8.4 e 3.1.7)." },
pisoMetalico: { nome: "Piso metálico", nomeLocacao: "Piso metálico com gancho 0,37 × 2,05 m", descricao: "Piso de aço com gancho que engata na transversal.", un: "pç", largura: 0.37, pesos: { "2.05": 15.47 }, fonteId: "F04", confirmarRT: true, obs: "ficha Orguel (fachadeiro); a espessura do piso metálico não consta da ficha → parâmetro" },
alcapao: { comprimento: 2.5, nome: "Alçapão", nomeLocacao: "Portinhola", peca: "Portinhola", descricao: "Abertura do piso para a escada de acesso (NR-18 18.12.14).", un: "pç", largura: 0.60, volumetrico: true, pesoKg: null, fonteId: "F04", confirmarRT: true, obs: "0,60 × 2,5 m na ficha Orguel (p.4); peso por volume × densidade derivada (790 kg/m³, R1)" },
rodapeMadeira: { nome: "Rodapé de madeira", nomeLocacao: "Rodapé", peca: "Rodapé", descricao: "Rodapé do piso de trabalho, altura mínima 0,15 m rente ao piso (NR-18 18.9.4.2 c).", un: "pç", volumetrico: true, pesoKg: null, fonteId: "F01", confirmarRT: true, obs: "a altura mínima é da NR-18; dimensões comerciais e peso da madeira SEM FONTE (rodapé metálico Mecanflex: F05 p.4, sem peso)" },
escadaMao: { nome: "Escada de mão", nomeLocacao: "Escada Montada", peca: "Escada Montada", descricao: "Escada de acesso por levante, largura mínima 0,40 m e degraus a cada 0,25–0,30 m (NR-18 18.12.14 a), até 7 m de extensão e ultrapassando 1,00 m o piso superior (18.8.6.13); inclinação de 50° a 75° (18.8.2 b).", un: "pç", largura: 0.40, pesoKg: null, fonteId: "F05", confirmarRT: true, passoCompr: 0.25, maxCompr: 7.0, anguloAlvo: 75, anguloMin: 50, anguloMax: 75, obs: "escada de acesso ø48 × 2 m do Mecanflex (p.4), sem peso; os comprimentos comerciais acima de 2 m (passo de 0,25 m) NÃO têm fonte de catálogo: o projeto escolhe o comprimento pela regra da NR-18 e a locadora confirma" },
escadaMarinheiro: { nome: "Escada marinheiro", nomeLocacao: "Arco", peca: "Arco", descricao: "Escada fixa vertical (NR-18 18.8.6.2) de módulos de 2,00 m, largura 0,40 m.", un: "pç", largura: 0.40, modulo: 2.0, pesoKg: null, fonteId: "F08", confirmarRT: true, obs: "Andasa: altura 1 ou 2 m, largura 400 mm; peso SEM FONTE" },
escadaColetiva: { nome: "Lance de escada de uso coletivo", nomeLocacao: "Lance de Escada Coletiva", peca: "Lance de Escada Coletiva", descricao: "Lance da torre de escada de uso coletivo: largura ≥ 0,60 m, corrimão dos dois lados, degraus antiderrapantes, espelho ≤ 0,20 m (NR-18 18.12.14 b e 18.8.6.1).", un: "pç", largura: 0.60, espelhoMax: 0.20, pisoMin: 0.25, pesoKg: null, fonteId: "F01", confirmarRT: true, obs: "medidas pelas regras da NR-18 (18.12.14 b; 18.8.6.1); peso SEM FONTE de catálogo" },
cancela: { nome: "Cancela", nomeLocacao: "Cancela de Acesso", peca: "Cancela de Acesso", descricao: "Cancela no guarda-corpo, na chegada da torre de escada ao piso de trabalho. A NR-18 não traz item para a cancela: boa prática.", un: "pç", pesoKg: null, fonteId: null, confirmarRT: true, obs: "cancela SEM item de norma e SEM fonte de catálogo — confirmar com o responsável técnico" },
plataformaDescanso: { nome: "Plataforma de descanso", nomeLocacao: "Plataforma de Descanso 0,60 × 0,60 m", peca: "Plataforma de Descanso", descricao: "Plataforma de descanso 0,60 × 0,60 m com guarda-corpo entre lances da escada marinheiro (NR-18 18.8.6.2).", un: "pç", largura: 0.60, pesoKg: null, fonteId: "F01", confirmarRT: true, obs: "dimensões da NR-18 18.8.6.2; peso SEM FONTE" },
fixacaoMarinheiro: { nome: "Fixação da escada marinheiro", nomeLocacao: "Fixação da Escada Marinheiro", peca: "Fixação da Escada Marinheiro", descricao: "Fixação da escada fixa a cada 3 m e no topo (NR-18 18.8.6.2).", un: "pç", pesoKg: null, fonteId: "F01", confirmarRT: true, obs: "intervalo da NR-18 18.8.6.2; peça SEM FONTE de catálogo" },
calco: { nome: "Calço de madeira", nomeLocacao: "Calço", peca: "Calço", pesoPorM: 9, descricao: "Distribui a carga da base no solo.", un: "pç", pesoKg: null, fonteId: "F22", confirmarRT: true, obs: "Calço = pedaço de pranchão 0,30 × 0,038 × 0,50 m (9 kg/m, apostila R1). HSA 3.3.1 pede calço com ≥ 35 mm de espessura, ≥ 220 mm de largura e ≥ 1 000 cm² de área em solo (a prancha 0,24 × 0,045 × 0,50 atende); peso derivado do pranchão" },
olhal: { nome: "Olhal de ancoragem", nomeLocacao: "Olhal / chumbador de ancoragem", descricao: "Dispositivo fixado na face (chumbado ou cravado), por onde passa o tubo de amarração. Capacidade a definir pelo RT.", un: "pç", pesoKg: null, fonteId: "F22", confirmarRT: true, obs: "o HSA pede ≥ 6,25 kN de capacidade de trabalho (3.3.2); catálogo de olhal brasileiro SEM FONTE" },
tela: { nome: "Tela de proteção", nomeLocacao: "Tela de proteção da fachada (m²)", descricao: "Tela da 1ª plataforma até 2 m acima da última (NR-18 18.12.15).", un: "m²", pesoKg: null, fonteId: "F01", confirmarRT: false, obs: "peso SEM FONTE" }
}
};
var p = {
afastamento: { padrao: 0.20, fonteId: null, obs: "face → linha interna de montantes: sem fonte brasileira" },
vaoMax: { padrao: 2.00, fonteId: "F24", obs: "TG20 (secundária): 2,4 m; fachadeiro Orguel: painel de 2,0 m (F04 p.2)" },
levanteMax: { padrao: 2.00, fonteId: "F24", obs: "TG20 (secundária) e painel Orguel de 2 000 mm (F04 p.2): cada andar de serviço com no máximo 2,00 m" },
hVarredor: { padrao: 0.15, fonteId: "F22", obs: "HSA 3.2.3: a 1ª travessa o mais perto possível do pé do montante; a distância exata não tem fonte" },
rodapeEsp: { padrao: 0.025, fonteId: null, obs: "espessura da tábua do rodapé: tábua serrada de 1\" (25 mm), decisão RA de 27/10/2026 (sem fonte de norma; o rodapé não é peça calculada)" },
diagCada: { padrao: 5, fonteId: null, obs: "frequência das prumadas de diagonal: sem fonte brasileira" },
ancH: { padrao: 6.0, fonteId: "R2", regra: true, max: 6.0, obs: "REGRA NBR 6494:1990 4.5.2 (exemplar não licenciado — conferir): amarrações a no máximo 6,00 m entre si nas duas direções e ≥ 1 a cada 36,00 m²" },
ancV: { padrao: 4.0, fonteId: "R2", regra: true, max: 6.0, obs: "REGRA NBR 6494:1990 4.5.2 (exemplar não licenciado — conferir): ancH × ancV ≤ 36 m²" },
espPisoMetal: { padrao: 0.045, fonteId: null, obs: "espessura do piso metálico: a ficha Orguel não informa" },
pranchaVaoMax: { padrao: 2.00, fonteId: "R1", obs: "vão máximo do pranchão de 38 mm: 2,00 m, com apoio ≥ 0,20 m (apostila; NBR 6494 3.1.8.2 pede vão ≤ 2,00 m para a tábua de 0,025 m)" },
pranchaBalancoMax: { padrao: 0.20, fonteId: "R2", regra: true, obs: "REGRA NBR 6494:1990 3.1.8.4: balanço da prancha além do apoio ≤ 0,20 m" },
roscaBase: { padrao: 0.10, fonteId: null, obs: "rosca exposta da base regulável para nivelar: 0,10 m por decisão do projeto (confirmar RT). Altura da base = placa (0,10 m) + rosca. A carga admissível da base cai com a rosca exposta: tabela da apostila de 8 a 40 cm (R1), usada na verificação da E4. Sapata ajustável Orguel: 330 mm de curso total (F04 p.3)" },
densMadeira: { padrao: 790, fonteId: "R1", derivado: true, obs: "densidade da madeira do rodapé e do alçapão: 790 kg/m³, DERIVADA da apostila (pranchão 38 × 300 mm = 9 kg/m → 9 / 0,0114 m²) — confirmar RT" },
luvaDistMin: { padrao: 0.15, fonteId: null, obs: "folga mínima entre a emenda e a braçadeira do nó (duas braçadeiras lado a lado): critério de modelagem" },
emendaTerco: { padrao: 1 / 3, fonteId: null, obs: "emenda da travessa a no máximo 1/3 do vão a partir de um montante: boa prática de montagem, fonte secundária não localizada (o HSA 3.2.2 pede luva onde não há tração)" },
umaEmendaPorVao: { padrao: 1, fonteId: "R1", obs: "uma emenda só por vão, no montante e na travessa (apostila)" },
emendaDesencontro: { padrao: 0.50, fonteId: null, obs: "emendas desencontradas entre montantes vizinhos em pelo menos 0,50 m: boa prática, sem fonte" },
emendaTravessa: { padrao: 0.30, fonteId: null, obs: "nenhuma emenda de montante a menos de 0,30 m de uma travessa: boa prática, sem fonte" },
escadaUltrapassa: { padrao: 1.00, fonteId: "F01", regra: true, obs: "REGRA NR-18 18.8.6.13: a escada de mão ultrapassa em 1,00 m (no mínimo) o piso superior" },
escadaMaxLance: { padrao: 7.0, fonteId: "F01", regra: true, obs: "REGRA NR-18 18.8.6.13: escada de mão com no máximo 7 m de extensão" },
larguraMinima: { padrao: 0.60, fonteId: "R2", regra: true, obs: "REGRA NBR 6494:1990 4.5.6 (exemplar não licenciado — conferir): plataforma com largura ≥ 0,60 m e altura livre ≥ 1,75 m" },
alturaLivreMin: { padrao: 1.75, fonteId: "R2", regra: true, obs: "REGRA NBR 6494:1990 4.5.6: altura livre ≥ 1,75 m entre pisos forrados" }
};
var q = {
caminho: "", contorno: "", comprimento: 6, fechado: false, linhaE: "face", lado: "esquerda",
altura: 6.0, afastamento: 0.20, nPranchas: 4, largura: 0, vaoMax: 2.00, levanteMax: 2.00, hVarredor: 0.15,
pisos: "topo", piso: "madeira",
guarda: 1.20, intermediaria: 0.70, rodape: 0.20, rodapeEsp: 0.025, guardaInterno: false, tela: true,
tubo: "HSS48.3X3.0", barras: "6; 5,75; 5,5; 5,25; 5; 4,75; 4,5; 4,25; 4; 3,75; 3,5; 3,25; 3; 2,75; 2,5; 2,25; 2; 1,75; 1,5; 1,25; 1; 0,75; 0,5", nr34Montantes: false, pontaMin: 0.10, pontaMax: 0.30,
diagCada: 5, diagTransv: true,
ancoragem: "tubo", ancH: 6.0, ancV: 4.0,
base: "regulavel", roscaBase: 0.10, calco: true, acesso: "auto", acessoPos: 0, conexoes3d: true,
travaTopo: true, posteGuarda: false, ancTopo: true, abracDupla: "", faceAte: null,
sistema: "tuboroll", linha: "roseta", larguraModulo: 0.80, offPiso: 0, regulagemMax: 0.25
};
var r = ["comprimento", "altura", "afastamento", "nPranchas", "largura", "vaoMax", "levanteMax", "hVarredor", "guarda", "intermediaria", "rodape", "rodapeEsp",
"pontaMin", "pontaMax", "diagCada", "ancH", "ancV", "acessoPos", "roscaBase", "larguraModulo", "offPiso", "regulagemMax"];
var s = ["nr34Montantes", "fechado", "guardaInterno", "tela", "diagTransv", "calco", "conexoes3d", "travaTopo", "posteGuarda", "ancTopo"];
var t = "módulo do multidirecional não carregou (js/andaimemulti.js).";
function u() { return b("AndaimeMulti", "./andaimemulti.js"); }
function v(Y) { return !!Y && String(Y.sistema) === "multidirecional"; }
function w() { return i(q); }
function x(Y) { return !(Y === false || Y === "false" || Y === 0 || Y === "0" || Y === "nao" || Y === "não"); }
function y(Y) {
if (v(Y)) { var Z = u(); if (Z) return Z.normalizar(Y); }
var _ = i(q);
Object.keys(Y || {}).forEach(function ($) { if (Y[$] != null && Y[$] !== "") _[$] = i(Y[$]); });
r.forEach(function ($) { _[$] = d(_[$], q[$]); });
s.forEach(function ($) { _[$] = x(_[$]); });
return _;
}
function z(Y) {
var Z = []; String(Y == null ? "" : Y).split(";").forEach(function (_) { var $ = String(_).trim().split(/\s+/); if ($.length < 2) return; var aa = d($[0], NaN), ba = d($[1], NaN); if (isFinite(aa) && isFinite(ba)) Z.push([aa, ba]); });
return Z;
}
function A(Y) {
var Z = []; String(Y == null ? "" : Y).split(/[;\s]+/).forEach(function (_) { var $ = d(_, NaN); if (isFinite($) && $ > 0) Z.push(f($)); });
Z.sort(function (_, $) { return $ - _; });
return Z.filter(function (_, $) { return $ === 0 || _ !== Z[$ - 1]; });
}
function B(Y) {
var Z = z(Y.contorno), _ = !!Y.fechado, $ = null;
if (Z.length >= 3) { $ = Z; _ = true; }
else { var aa = z(Y.caminho); if (aa.length >= 2) $ = aa; }
if (!$) $ = [[0, 0], [d(Y.comprimento, 6), 0]];
if (_ && $.length >= 4 && j($[0][0] - $[$.length - 1][0], $[0][1] - $[$.length - 1][1]) < 1e-6) $ = $.slice(0, -1);
return { cam: $, fechado: _ };
}
function C(Y) { var Z = 0; for (var _ = 0; _ < Y.length; _++) { var $ = Y[(_ + 1) % Y.length]; Z += Y[_][0] * $[1] - $[0] * Y[_][1]; } return Z / 2; }
function D(Y) {
var Z = b("PerfisAco", "./perfisaco.js"), _ = null;
try { _ = Z && Z.obter ? Z.obter(Y) : null; } catch (da) { _ = null; }
var $ = /X([\d.]+)/i.exec(String(Y || "")), aa = $ ? d($[1], o.tubo.paredeNominalMm) : o.tubo.paredeNominalMm;
var ba = _ && _.D ? _.D : o.tubo.Dmm;
var ca = _ && (_.tn || _.t) ? (_.tn || _.t) : null;
return { nome: Y, ok: !!(_ && _.D), D: ba / 1000, Dmm: ba, paredeMm: ca, kgm: o.tubo.kgmLista, kgmBim: _ && _.massa ? _.massa : null, rotulo: "Tubo Ø" + g(ba, 1) + " × " + g(aa, 1) + " mm" };
}
function E(Y, Z, _) {
var $ = {}, aa = String(Y.pisos == null ? "topo" : Y.pisos).trim().toLowerCase();
$[Z] = true;
if (aa === "todos") { for (var ba = 1; ba <= Z; ba++) $[ba] = true; }
else if (aa !== "topo" && aa !== "") {
String(Y.pisos).split(/[;\s]+/).forEach(function (ca) { var da = d(ca, NaN); if (isFinite(da) && da > 0) { var ea = Math.max(1, Math.min(Z, Math.round(da / _))); $[ea] = true; } });
}
return Object.keys($).map(Number).sort(function (ca, da) { return ca - da; });
}
function F(Y) {
if (v(Y)) { var Z = u(); return Z ? Z.validar(Y) : t; }
var _ = y(Y), $ = B(_), aa = $.cam;
var ba = String(_.caminho || "").trim(), ca = String(_.contorno || "").trim(), da = z(_.caminho), ea = z(_.contorno);
if (ca && ea.length < 3) return "Andaime: o contorno precisa de 3 pontos ou mais (x z; x z…).";
if (!(ca && ea.length >= 3) && ba && da.length < 2) return "Andaime: o caminho precisa de 2 pontos ou mais (x z; x z…).";
if (_.fechado && !(ea.length >= 3 || da.length >= 3)) return "Andaime fechado (em volta de um equipamento): precisa de um contorno de 3 pontos ou mais.";
var fa = $.fechado ? aa.length : aa.length - 1, ga;
for (ga = 0; ga < fa; ga++) { var ha = aa[ga], ia = aa[(ga + 1) % aa.length]; if (j(ia[0] - ha[0], ia[1] - ha[1]) < 0.30) return "Andaime: o trecho " + (ga + 1) + " tem menos de 0,30 m (dois pontos quase no mesmo lugar)."; }
if (aa.length === 2 && !(ba || ca) && !(_.comprimento >= 1 && _.comprimento <= 200)) return "Andaime: comprimento de 1 a 200 m (clique o começo e o fim, ou digite).";
var ja = $.fechado ? 0 : 1, ka = $.fechado ? aa.length : aa.length - 1;
for (var la = ja; la < ka; la++) {
var ma = aa[(la - 1 + aa.length) % aa.length], na = aa[la], oa = aa[(la + 1) % aa.length];
var pa = [na[0] - ma[0], na[1] - ma[1]], qa = [oa[0] - na[0], oa[1] - na[1]];
var ra = Math.max(-1, Math.min(1, k(pa, qa) / (j(pa[0], pa[1]) * j(qa[0], qa[1]))));
var sa = 180 - Math.acos(ra) / m;
if (sa < 30 - 1e-6) return "Andaime: o encontro de " + g(sa, 0) + "° é fechado demais para o andaime (mínimo 30°): divida em dois andaimes.";
}
if (!(_.altura >= 0.5 && _.altura <= 60)) return "Altura do piso de trabalho de 0,5 a 60 m.";
if (!(_.guarda >= 1.20 - 1e-9)) return "Guarda-corpo de " + g(_.guarda) + " m: a NR-18 (18.9.4.2 a) pede travessão superior a 1,20 m. Aumente a altura do guarda-corpo.";
if (!(_.intermediaria >= 0.45 && _.intermediaria <= 0.80)) return "Travessão intermediário a " + g(_.intermediaria) + " m: a NR-18 (18.9.4.2 b) pede 0,70 m (aceito de 0,45 a 0,80 m). Ajuste a altura do intermediário.";
if (!(_.rodape >= 0.15 - 1e-9)) return "Rodapé de " + g(_.rodape) + " m: a NR-18 (18.9.4.2 c) pede no mínimo 0,15 m de altura rente ao piso. Aumente o rodapé.";
if (!(_.rodape <= 0.60)) return "Rodapé de " + g(_.rodape) + " m passa de 0,60 m: confira a altura (a NR-18 pede o mínimo de 0,15 m).";
if (!(_.rodapeEsp >= 0.01 && _.rodapeEsp <= 0.06)) return "Espessura do rodapé de 0,01 a 0,06 m.";
if (!(_.afastamento >= 0.05 && _.afastamento <= 0.60)) return "Afastamento da face de 0,05 a 0,60 m.";
if (!(Math.round(_.nPranchas) >= 1 && Math.round(_.nPranchas) <= 10)) return "Pranchas na largura: de 1 a 10.";
if (_.largura !== 0 && !(_.largura >= 0.30 && _.largura <= 3)) return "Largura do andaime de 0,30 a 3,00 m (0 = pela quantidade de pranchas).";
if (!(_.vaoMax >= 0.5 && _.vaoMax <= 3)) return "Vão longitudinal máximo de 0,5 a 3,0 m.";
if (!(_.levanteMax >= 1 && _.levanteMax <= 3)) return "Distância máxima entre travessas (levante) de 1,0 a 3,0 m.";
if (!(_.hVarredor >= 0.05 && _.hVarredor <= 0.5)) return "Travessa de base (varredor) de 0,05 a 0,50 m acima da base.";
if (["madeira", "metalico"].indexOf(String(_.piso)) < 0) return "Piso: madeira ou metálico.";
if (["auto", "escada", "coletiva", "marinheiro", "nenhum"].indexOf(String(_.acesso)) < 0) return "Acesso: automático, escada de mão por lance, torre coletiva, marinheiro ou nenhum.";
if (["tubo", "nenhuma"].indexOf(String(_.ancoragem)) < 0) return "Ancoragem: tubo ou nenhuma.";
if (["regulavel", "fixa", "rodizio"].indexOf(String(_.base)) < 0) return "Base: regulável, fixa ou rodízio.";
if (!(_.roscaBase >= 0 && _.roscaBase <= 0.40 + 1e-9)) return "Rosca exposta da base regulável de 0 a 0,40 m (a tabela de carga da apostila vai de 8 a 40 cm).";
if (!(_.diagCada >= 1)) return "Diagonais: uma prumada a cada N vãos, N de 1 em diante.";
if (!(_.ancH > 0 && _.ancV > 0)) return "Ancoragem: os espaçamentos horizontal e vertical têm de ser maiores que zero.";
if (!(_.pontaMin >= 0.05 && _.pontaMax >= _.pontaMin && _.pontaMax <= 1)) return "Balanço do tubo: mínimo de 0,05 m e máximo maior que o mínimo (até 1,0 m).";
var ta = D(_.tubo);
if (ta.ok && (ta.Dmm < o.tubo.diametroMinMm - 1e-9 || (ta.paredeMm != null && ta.paredeMm < o.tubo.paredeMinMm - 1e-9))) return "Tubo " + _.tubo + " (Ø " + g(ta.Dmm, 1) + " mm, parede " + g(ta.paredeMm, 2) + " mm): a NBR 6494 (4.5.5) pede montante metálico com parede ≥ 2,65 mm e Ø ≥ 42,2 mm. Escolha outro tubo.";
if (_.acesso === "coletiva" && $.fechado) return "Acesso coletivo (torre de escada) em andaime fechado: a torre fica numa cabeceira e o contorno fechado não tem cabeceira. Use escada de mão por lance ou marinheiro, ou abra o contorno.";
if (_.ancoragem === "tubo" && (_.ancH > p.ancH.max + 1e-9 || _.ancV > p.ancV.max + 1e-9 || _.ancH * _.ancV > 36 + 1e-9)) return "Ancoragem " + g(_.ancH) + " × " + g(_.ancV) + " m (" + g(_.ancH * _.ancV) + " m²): a NBR 6494 (4.5.2) pede amarração a no máximo 6,00 m nas duas direções e ao menos uma a cada 36,00 m². Diminua os espaçamentos.";
if (!A(_.barras).length) return "Comprimentos comerciais dos tubos: digite pelo menos um (ex.: 6; 5; 4; 3; 2,5; 2; 1,5; 1).";
if (!(d(_.acessoPos, 0) >= 0 && d(_.acessoPos, 0) <= 1)) return "Posição da escada de 0 a 1 ao longo do caminho (0 = 1º vão).";
var ua = Math.max(1, Math.ceil(_.altura / _.levanteMax - 1e-9)), va = _.altura / ua, wa = E(_, ua, va);
if (_.acesso === "nenhum" && wa[0] * va > 1.0 + 1e-9) return "Sem acesso: a NR-18 (18.12.14) exige escada quando o piso de trabalho passa de 1,00 m (aqui o piso mais baixo está a " + g(wa[0] * va) + " m). Escolha escada, torre coletiva ou marinheiro (ou deixe em automático).";
var xa = _.piso === "metalico" ? 0.37 : 0.30, ya = ta.D, za = _.largura > 0 ? _.largura : Math.round(_.nPranchas) * xa + ya + 0.01;
if (za < p.larguraMinima.padrao - 1e-9) return "Largura da plataforma de " + g(za) + " m: a NBR 6494 (4.5.6) pede no mínimo 0,60 m. Aumente as pranchas na largura.";
var Aa = _.piso === "metalico" ? p.espPisoMetal.padrao : o.pecas.pranchaMadeira.esp;
for (var Ba = 1; Ba < wa.length; Ba++) { var Ca = (wa[Ba] - wa[Ba - 1]) * va - Aa; if (Ca < p.alturaLivreMin.padrao - 1e-9) return "Altura livre de " + g(Ca) + " m entre os pisos de " + g(wa[Ba - 1] * va) + " e " + g(wa[Ba] * va) + " m: a NBR 6494 (4.5.6) pede no mínimo 1,75 m entre pisos forrados. Tire um dos pisos (pisos: topo) ou aumente o levante."; }
if (_.base === "rodizio" && _.altura > 4 * za + 1e-9) return "Andaime sobre rodízios: a altura do piso (" + g(_.altura) + " m) passa de 4 vezes a menor dimensão da base (" + g(za) + " m → máximo " + g(4 * za) + " m) — NBR 6494 (4.5.12). Alargue a base ou use base fixa com ancoragem.";
if (!$.fechado && aa.length === 2 && _.ancoragem === "nenhuma") {
var Da = j(aa[1][0] - aa[0][0], aa[1][1] - aa[0][1]);
if (Math.ceil(Da / _.vaoMax - 1e-9) === 1) {
var Ea = D(_.tubo).D, Fa = _.piso === "metalico" ? 0.37 : 0.30, Ga = _.largura > 0 ? _.largura : Math.round(_.nPranchas) * Fa + Ea + 0.01, Ha = Math.min(Da, Ga);
if (_.altura > 4 * Ha + 1e-9) return "Torre sem ancoragem: a altura do piso (" + g(_.altura) + " m) passa de 4 vezes a menor dimensão da base (" + g(Ha) + " m → máximo " + g(4 * Ha) + " m) — NR-18 18.12.3. Ancore à estrutura ou alargue a base.";
}
}
return null;
}
function G(Y, Z, _, $, aa, ba, ca) {
var da = null;
Y.forEach(function (ea) {
var fa = {};
function ga(ka) {
var la = Math.round(ka * 1e4);
if (fa.hasOwnProperty(la)) return fa[la];
fa[la] = null;
var ma = null;
for (var na = 0; na < $.length; na++) {
var oa = $[na], pa = ka + oa, qa = null;
if (pa > _ + 1e-9) continue;
if (ca && !ca(oa, ka)) continue;
if (pa >= Z - 1e-9) qa = [oa];
else if (aa(pa, ka, ea)) { var ra = ga(pa); if (ra) qa = [oa].concat(ra); }
if (qa && (!ma || qa.length < ma.length)) ma = qa;
}
fa[la] = ma; return ma;
}
var ha = ga(ea); if (!ha) return;
var ia = 0; ha.forEach(function (ka) { ia += ka; });
var ja = { seq: ha, s0: ea, fim: ea + ia, n: ha.length, desb: ba == null ? 0 : Math.abs((-ea) - (ea + ia - ba)) };
if (!da || ja.n < da.n || (ja.n === da.n && ja.desb < da.desb - 1e-9)) da = ja;
});
return da;
}
function H(Y, Z, _) {
var $ = [], aa = Y, ba = _[0], ca = 0;
while (aa < Z - 1e-9 && ca++ < 1000) {
var da = Z - aa, ea = null;
if (da > ba + 1e-9) ea = ba; else { for (var fa = _.length - 1; fa >= 0; fa--) if (_[fa] >= da - 1e-9) { ea = _[fa]; break; } if (ea == null) ea = ba; }
$.push(ea); aa += ea;
}
return { seq: $, s0: Y, fim: aa, n: $.length, desb: 0 };
}
function I(Y) {
if (v(Y)) { var Z = u(); return Z ? Z.montar(Y) : { ok: false, erro: t, avisos: [] }; }
var _ = y(Y), $ = F(Y);
if ($) return { ok: false, erro: $, avisos: [] };
var aa = D(_.tubo), ba = aa.D, ca = p;
var da = [], ea = {}, fa = [];
function ga(Re) { if (!ea[Re]) { ea[Re] = 1; da.push(Re); } }
var ha = A(_.barras), ia = ha[0];
var ja = _.piso !== "metalico";
var ka = ja ? o.pecas.pranchaMadeira.largura : o.pecas.pisoMetalico.largura;
var la = ja ? o.pecas.pranchaMadeira.esp : ca.espPisoMetal.padrao;
if (!ja) ga("Espessura do piso metálico: a ficha do fabricante não informa; usando " + g(la, 3) + " m (confirmar com o responsável técnico).");
var ma = Math.max(1, Math.round(_.nPranchas)), na, oa = 0;
if (_.largura > 0) {
na = _.largura; ma = Math.max(1, Math.floor((na - ba - 0.01) / ka + 1e-9)); oa = na - ba - 0.01 - ma * ka;
if (oa > 0.03 + 1e-9) ga("Largura forçada de " + g(na) + " m: sobra " + g(oa) + " m sem forração entre as " + ma + " pranchas e os montantes — a NR-18 (18.12.5) pede forração completa. Ajuste a largura ou a quantidade de pranchas.");
} else na = ma * ka + ba + 0.01;
if (_.vaoMax > 2.4 + 1e-9) ga("Vão longitudinal de " + g(_.vaoMax) + " m passa de 2,4 m (referência TG20, fonte secundária): confirmar com o responsável técnico.");
if (_.levanteMax > 2.0 + 1e-9) ga("Levante de " + g(_.levanteMax) + " m passa de 2,0 m (referência: artigo e painel Orguel, fontes secundária e de fabricante): confirmar com o responsável técnico.");
var pa = o.pecas[_.base === "rodizio" ? "rodizio" : (_.base === "fixa" ? "baseFixa" : "baseRegulavel")];
var qa = _.base === "regulavel" ? d(_.roscaBase, ca.roscaBase.padrao) : 0;
var ra = pa.h + qa;
var sa = _.calco && _.base !== "rodizio" ? o.pecas.pranchaMadeira.esp : 0;
var ta = sa + ra;
var ua = Math.max(1, Math.ceil(_.altura / _.levanteMax - 1e-9)), va = _.altura / ua;
var wa = ta + _.hVarredor;
function xa(Re) { return Re * va; }
function ya(Re) { return Re * va - la - 1.5 * ba; }
if (ya(1) < wa + 0.10 - 1e-9) return { ok: false, erro: "Altura do 1º levante (" + g(va) + " m) baixa demais para o calço e a base escolhidos: a travessa do 1º piso ficaria a menos de 0,10 m do varredor. Aumente a altura ou troque a base (o rodízio é alto).", avisos: da };
var za = E(_, ua, va), Aa = {}; za.forEach(function (Re) { Aa[Re] = true; });
var Ba = _.acesso, Ca = "", Da = xa(za[0]);
if (Ba === "auto") {
if (Da <= 1.0 + 1e-9) { Ba = "nenhum"; Ca = "O piso de trabalho mais baixo está a " + g(Da) + " m (até 1,00 m): sem escada (NR-18 18.12.14)."; }
else { Ba = "escada"; Ca = "O piso de trabalho mais baixo está a " + g(Da) + " m (acima de 1,00 m): escada de mão por levante, passando pelo alçapão e ultrapassando o piso em 1,00 m (NR-18 18.12.14 a; 18.8.6.13)."; }
} else Ca = "Acesso escolhido pelo usuário: " + Ba + ".";
if ((Ba === "escada") && xa(ua) > 10 + 1e-9) ga("Piso do topo a " + g(xa(ua)) + " m (acima de 10 m): considere o acesso por torre de escada de uso coletivo (NR-18 18.12.14 b) — a escolha não muda sozinha.");
var Ea = [{ k: 0, y: f(wa), piso: false, papel: "varredor" }];
for (var Fa = 1; Fa <= ua; Fa++) Ea.push({ k: Fa, y: f(ya(Fa)), yPiso: f(xa(Fa)), piso: !!Aa[Fa], papel: "travessa" });
var Ga = xa(ua);
var Ha = _.afastamento, Ia = _.afastamento + na;
var Ja = B(_), Ka = Ja.cam, La = Ja.fechado, Ma = Ka.length, Na = La ? Ma : Ma - 1;
var Oa;
if (La) { var Pa = C(Ka), Qa = Pa > 0 ? 1 : -1; Oa = String(_.lado) === "dentro" ? -Qa : Qa; }
else Oa = String(_.lado) === "direita" ? -1 : 1;
var Ra = [];
for (var Sa = 0; Sa < Na; Sa++) {
var Ta = Ka[Sa], Ua = Ka[(Sa + 1) % Ma], Va = j(Ua[0] - Ta[0], Ua[1] - Ta[1]), Wa = [(Ua[0] - Ta[0]) / Va, (Ua[1] - Ta[1]) / Va];
Ra.push({ ti: Sa, P: Ta, L: Va, u: Wa, ns: [Oa * Wa[1], -Oa * Wa[0]], sS: 0, sE: Va, sOS: null, sOE: null });
}
function Xa(Re, Se) {
var Te = Ka[Re], Ue = La ? (Re - 1 + Na) % Na : Re - 1, Ve = Re < Na ? Re : null;
var We = (La || Re > 0) ? Ra[Ue].ns : null, Xe = Ve != null ? Ra[Ve].ns : null;
if (!We) We = Xe; if (!Xe) Xe = We;
var Ye = 1 + k(We, Xe);
return [Te[0] + Se * (We[0] + Xe[0]) / Ye, Te[1] + Se * (We[1] + Xe[1]) / Ye];
}
function Ya(Re, Se, Te) { return [Re.P[0] + Re.u[0] * Se + Re.ns[0] * Te, Re.P[1] + Re.u[1] * Se + Re.ns[1] * Te]; }
function Za(Re, Se) { return (Se[0] - Re.P[0]) * Re.u[0] + (Se[1] - Re.P[1]) * Re.u[1]; }
var _a = La ? 0 : 1, $a = La ? Na : Na;
for (var ab = _a; ab < $a; ab++) {
var bb = La ? (ab - 1 + Na) % Na : ab - 1, cb = ab, db = Ra[bb], eb = Ra[cb];
var fb = Xa(ab, Ha), gb = Xa(ab, Ia), hb = k(db.ns, eb.u) <= 1e-9;
if (hb) { db.sE = Za(db, gb); eb.sS = Za(eb, fb); var ib = Za(eb, gb); if (ib < eb.sS - 1e-6) eb.sOS = ib; }
else { db.sE = Za(db, fb); db.sOE = Za(db, gb); eb.sS = Za(eb, gb); }
}
var jb = 0, kb = 0;
for (Sa = 0; Sa < Na; Sa++) { if (Ra[Sa].sE - Ra[Sa].sS < 0.30) return { ok: false, erro: "Andaime: o trecho " + (Sa + 1) + " fica com menos de 0,30 m de faixa depois de resolver os cantos (largura " + g(na) + " m): afaste os pontos ou use outro afastamento.", avisos: da }; kb += Ra[Sa].L; }
var lb = [];
function mb(Re, Se, Te) {
for (var Ue = 0; Ue < lb.length; Ue++) if (j(lb[Ue].x - Re[0], lb[Ue].z - Re[1]) < 0.02) { lb[Ue][Se] = true; return lb[Ue]; }
var Ve = { id: lb.length, key: "P" + lb.length, x: f(Re[0]), z: f(Re[1]), trecho: Te, inner: false, outer: false, cab: false }; Ve[Se] = true; lb.push(Ve); return Ve;
}
function nb(Re) { for (var Se = 0; Se < lb.length; Se++) if (j(lb[Se].x - Re[0], lb[Se].z - Re[1]) < 0.02) return lb[Se]; return null; }
var ob = [], pb = [], qb = 0;
Ra.forEach(function (Re) {
var Se = Re.sE - Re.sS; Re.nb = Math.max(1, Math.ceil(Se / _.vaoMax - 1e-9)); Re.est = []; Re.outerExt = []; Re.cumIni = jb;
for (var Te = 0; Te <= Re.nb; Te++) {
var Ue = Re.sS + Se * Te / Re.nb, Ve = Ya(Re, Ue, Ha), We = Ya(Re, Ue, Ia), Xe = { id: ob.length, trecho: Re.ti, k: Te, s: Ue, pi: Ve, pe: We, cum: jb + Ue, outerOnly: false };
ob.push(Xe); Re.est.push(Xe.id);
var Ye = !La && ((Re.ti === 0 && Te === 0) || (Re.ti === Na - 1 && Te === Re.nb));
var Ze = mb(Ve, "inner", Re.ti), _e = mb(We, "outer", Re.ti); if (Ye) { Ze.cab = true; _e.cab = true; }
}
if (Re.sOS != null) {
var $e = Re.sS - Re.sOS, af = Math.max(1, Math.ceil($e / _.vaoMax - 1e-9));
for (var bf = 0; bf < af; bf++) {
var cf = Re.sOS + $e * bf / af, df = Ya(Re, cf, Ia), ef = { id: ob.length, trecho: Re.ti, k: -1, s: cf, pi: null, pe: df, cum: jb + cf, outerOnly: true };
ob.push(ef); Re.outerExt.push(ef.id); mb(df, "outer", Re.ti);
}
}
for (var ff = 0; ff < Re.nb; ff++) pb.push({ idx: pb.length, trecho: Re.ti, v: ff, s0: Re.sS + Se * ff / Re.nb, s1: Re.sS + Se * (ff + 1) / Re.nb, spanI: Se / Re.nb });
qb += Re.nb; jb += Re.L;
});
var rb = pb.length;
function sb(Re, Se, Te, Ue) {
var Ve = Se === "e" ? Ia : Ha, We = [];
lb.forEach(function (Xe) {
var Ye = [Xe.x - Re.P[0], Xe.z - Re.P[1]], Ze = Ye[0] * Re.ns[0] + Ye[1] * Re.ns[1], _e = Ye[0] * Re.u[0] + Ye[1] * Re.u[1];
if (Math.abs(Ze - Ve) < 0.01 && _e >= Te - 0.01 && _e <= Ue + 0.01) We.push({ s: _e, key: Xe.key, xz: [Xe.x, Xe.z] });
});
We.sort(function (Xe, Ye) { return Xe.s - Ye.s; });
return We;
}
var tb = 0, ub = 0;
Ra.forEach(function (Re) {
Re.lineI = sb(Re, "i", Re.sS, Re.sE);
Re.lineE = sb(Re, "e", Re.sOS != null ? Re.sOS : Re.sS, Re.sE);
Re.lineEg = sb(Re, "e", Re.sOS != null ? Re.sOS : Re.sS, Re.sOE != null ? Re.sOE : Re.sE);
for (var Se = 0; Se + 1 < Re.lineI.length; Se++) ub = Math.max(ub, Re.lineI[Se + 1].s - Re.lineI[Se].s);
for (Se = 0; Se + 1 < Re.lineE.length; Se++) tb = Math.max(tb, Re.lineE[Se + 1].s - Re.lineE[Se].s);
});
var vb = []; if (!La) { vb.push({ T0: Ra[0], st: ob[Ra[0].est[0]] }); var wb = Ra[Na - 1]; vb.push({ T0: wb, st: ob[wb.est[wb.est.length - 1]] }); }
var xb = [], yb = [], zb = [], Ab = [], Bb = [], Cb = [], Db = [], Eb = [], Fb = {};
var Gb = 0, Hb = 0, Ib = 0, Jb = 0;
function Kb(Re, Se, Te, Ue, Ve, We) {
var Xe = { id: "B" + (++Gb), papel: Re, a: [f(Se[0]), f(Se[1]), f(Se[2])], b: [f(Te[0]), f(Te[1]), f(Te[2])], L: Ue, cod: "tubo", corrida: Ve };
if (We) Object.keys(We).forEach(function (Ye) { Xe[Ye] = We[Ye]; });
xb.push(Xe); return Xe;
}
function Lb(Re, Se, Te) { yb.push({ id: "C" + (++Hb), tipo: Re, pos: [f(Se[0]), f(Se[1]), f(Se[2])], barras: Te }); }
function Mb(Re) {
var Se = Re + 2 * _.pontaMin - 1e-9, Te = null;
for (var Ue = ha.length - 1; Ue >= 0; Ue--) if (ha[Ue] >= Se) { Te = ha[Ue]; break; }
return Te;
}
function Nb(Re, Se, Te, Ue, Ve) {
var We = [Te[0] - Se[0], Te[1] - Se[1], Te[2] - Se[2]], Xe = Math.sqrt(We[0] * We[0] + We[1] * We[1] + We[2] * We[2]), Ye = Mb(Xe);
if (Ye == null) { Ye = ia; ga("Peça de " + g(Xe) + " m maior que o tubo comercial mais longo (" + g(ia) + " m): " + Re + " ficou curta — emende ou reduza o vão."); }
var Ze = (Ye - Xe) / 2, _e = [We[0] / Xe, We[1] / Xe, We[2] / Xe];
return Kb(Re, [Se[0] - _e[0] * Ze, Se[1] - _e[1] * Ze, Se[2] - _e[2] * Ze], [Te[0] + _e[0] * Ze, Te[1] + _e[1] * Ze, Te[2] + _e[2] * Ze], Ye, Ue, Ve);
}
var Ob = Ga + (_.tela ? 2.0 : _.guarda + 0.05), Pb = Ga + _.guarda + 0.05;
var Qb = _.faceAte == null || _.faceAte === "" ? null : d(_.faceAte, null);
var Rb = !!(_.tela && _.ancTopo && _.ancoragem === "tubo" && (Qb == null || Qb >= Ob + _.pontaMax - 0.10 - 1e-9));
var Sb = [];
if (_.tela && _.ancTopo && _.ancoragem === "tubo" && !Rb) ga("ancTopo desligado: a face/estrutura só vai até " + g(Qb) + " m e a ancoragem do topo ficaria a até " + g(Ob + _.pontaMax - 0.10) + " m — o balanço da tela é verificado como balanço.");
var Tb = []; za.forEach(function (Re) { Tb.push(xa(Re) + _.guarda, xa(Re) + _.intermediaria); });
var Ub = {};
var Vb = 1.05 * Math.max(na, ub, tb);
lb.forEach(function (Re, Se) {
var Te = Re.outer || Rb ? Ob : Pb, Ue = Re.outer || Re.cab || (_.guardaInterno && Re.inner), Ve = [];
lb.forEach(function (mf) { if (mf.id < Re.id && Ub[mf.key] && j(mf.x - Re.x, mf.z - Re.z) <= Vb) Ve = Ve.concat(Ub[mf.key]); });
var We = Se % 2 === 0 ? ha.slice() : ha.slice().reverse();
var Xe = function (mf, nf) { for (var pf = 0; pf < Ea.length; pf++) if (Math.abs(mf - Ea[pf].y) < nf - 1e-9) return false; return true; };
var Ye = function (mf) { if (!Ue) return true; for (var nf = 0; nf < Tb.length; nf++) if (Math.abs(mf - Tb[nf]) < 0.15 - 1e-9) return false; return true; };
var Ze = function (mf) { for (var nf = 0; nf < Ve.length; nf++) if (Math.abs(mf - Ve[nf]) < ca.emendaDesencontro.padrao - 1e-9) return false; return true; };
var _e = function (mf) { var nf = 0; for (var pf = 0; pf < Ea.length; pf++) if (Ea[pf].y < mf) nf++; return nf; };
var $e = function (mf, nf, pf) { return nf === pf || _e(mf) !== _e(nf); };
var af = _.nr34Montantes ? function (mf, nf) { return !(mf >= 4.5 - 1e-9 && nf >= ta + va - 1e-9); } : null;
var bf = function (mf) { for (var nf = 0; nf < Ea.length; nf++) { var pf = Math.abs(mf - Ea[nf].y); if (pf >= 0.15 - 1e-9 && pf <= 0.30 + 1e-9) return true; } return false; };
var cf = [
{ f: function (mf, nf, pf) { return $e(mf, nf, pf) && Xe(mf, 0.15) && bf(mf) && Ye(mf) && Ze(mf); }, av: null },
{ f: function (mf, nf, pf) { return $e(mf, nf, pf) && Xe(mf, 0.30) && Ye(mf) && Ze(mf); }, av: "emenda de montante a mais de 0,30 m do nó (no meio do levante): a rigidez da luva não tem fonte e o cálculo marca o levante como atenção" },
{ f: function (mf, nf, pf) { return $e(mf, nf, pf) && Xe(mf, 0.30) && Ye(mf); }, av: "emendas de montantes vizinhos não ficaram desencontradas em 0,50 m" },
{ f: function (mf) { return Xe(mf, 0.30); }, av: "emenda de montante a menos de 0,15 m do guarda-corpo" },
{ f: function (mf) { return Xe(mf, 0.15); }, av: "emenda de montante a menos de 0,30 m de uma travessa" },
{ f: function () { return true; }, av: "emenda de montante sem folga das travessas" }
];
var df = null, ef = -1;
for (var ff = 0; ff < cf.length && !df; ff++) { df = G([ta], Te, Te + _.pontaMax, We, cf[ff].f, null, af); ef = ff; }
if (!df) { df = H(ta, Te, ha); ef = 9; ga("Montante em (" + g(Re.x) + "; " + g(Re.z) + "): nenhuma combinação de barras fechou a altura; usei a maior barra repetida."); }
else if (ef > 0) ga("Montante em (" + g(Re.x) + "; " + g(Re.z) + "): " + cf[ef].av + " (confirmar com o responsável técnico).");
var gf = ta, hf = [], jf = "M" + Re.id, kf = [];
df.seq.forEach(function (mf, nf) {
var pf = Kb("montante", [Re.x, gf, Re.z], [Re.x, gf + mf, Re.z], mf, jf, { poste: Re.key, linha: Re.outer ? "e" : "i" });
kf.push({ id: pf.id, y0: gf, y1: gf + mf }); gf += mf; if (nf < df.seq.length - 1) hf.push(gf);
});
for (var lf = 0; lf + 1 < kf.length; lf++) Lb("luva", [Re.x, kf[lf].y1, Re.z], [kf[lf].id, kf[lf + 1].id]);
Ub[Re.key] = hf; Fb[Re.key] = kf;
if (df.fim - Te > _.pontaMax + 1e-6) ga("Montante em (" + g(Re.x) + "; " + g(Re.z) + "): balanço de " + g(df.fim - Te) + " m acima do topo (limite " + g(_.pontaMax) + " m).");
});
function Wb(Re, Se) {
var Te = Fb[Re] || [];
for (var Ue = 0; Ue < Te.length; Ue++) if (Se >= Te[Ue].y0 - 1e-6 && Se <= Te[Ue].y1 + 1e-6) return Te[Ue].id;
return null;
}
function Xb(Re, Se, Te, Ue) {
var Ve = Se[0].xz, We = Se[Se.length - 1].xz, Xe = [We[0] - Ve[0], We[1] - Ve[1]], Ye = j(Xe[0], Xe[1]), Ze = [Xe[0] / Ye, Xe[1] / Ye];
var _e = Se.map(function (sf) { return (sf.xz[0] - Ve[0]) * Ze[0] + (sf.xz[1] - Ve[1]) * Ze[1]; }), $e = 0, af;
for (af = 0; af + 1 < _e.length; af++) $e = Math.max($e, _e[af + 1] - _e[af]);
var bf = 0.30;
var cf = function (sf) { var tf = 0; for (var uf = 0; uf < _e.length; uf++) if (_e[uf] <= sf + 1e-9) tf++; return tf; };
var df = function (sf, tf, uf) { var vf = Infinity; for (var wf = 0; wf < _e.length; wf++) vf = Math.min(vf, Math.abs(sf - _e[wf])); if (tf !== uf && cf(sf) === cf(tf)) return false; return vf >= ca.luvaDistMin.padrao - 1e-9 && vf <= bf + 1e-9; };
var ef = []; for (var ff = 0; _.pontaMin + ff * 0.05 <= _.pontaMax + 1e-9; ff++) ef.push(-(_.pontaMin + ff * 0.05));
var gf = Math.min(2, _e.length), hf = function (sf, tf) { var uf = 0; for (var vf = 0; vf < _e.length; vf++) if (_e[vf] >= tf - 1e-6 && _e[vf] <= tf + sf + 1e-6) uf++; return uf >= gf; };
var jf = G(ef, Ye + _.pontaMin, Ye + _.pontaMax, ha, df, Ye, hf), kf = false;
if (!jf) { jf = G(ef, Ye + _.pontaMin, Ye + _.pontaMax, ha, function () { return true; }, Ye); kf = true; }
if (!jf) { jf = H(-_.pontaMin, Ye + _.pontaMin, ha); kf = true; }
if (kf) ga(Re + " de " + g(Ye) + " m: nenhuma combinação de barras deixa todas as emendas a no máximo 0,30 m de um montante (confirmar com o responsável técnico).");
var lf = "R" + (++Jb), mf = jf.s0, nf = [], pf;
jf.seq.forEach(function (sf) {
var tf = Kb(Re, [Ve[0] + Ze[0] * mf, Te, Ve[1] + Ze[1] * mf], [Ve[0] + Ze[0] * (mf + sf), Te, Ve[1] + Ze[1] * (mf + sf)], sf, lf, Ue);
nf.push({ id: tf.id, sA: mf, sB: mf + sf }); mf += sf;
});
for (pf = 0; pf + 1 < nf.length; pf++) Lb("luva", [Ve[0] + Ze[0] * nf[pf].sB, Te, Ve[1] + Ze[1] * nf[pf].sB], [nf[pf].id, nf[pf + 1].id]);
var qf = mf - Ye; if (qf > _.pontaMax + 1e-6) ga(Re + " com balanço de " + g(qf) + " m na ponta (limite " + g(_.pontaMax) + " m).");
var rf = { id: lf, papel: Re, P0: Ve, u: Ze, y: Te, bars: nf, sP: _e, pts: Se };
return rf;
}
function Yb(Re, Se) {
if (!Re) return null;
var Te = (Se[0] - Re.P0[0]) * Re.u[0] + (Se[1] - Re.P0[1]) * Re.u[1];
for (var Ue = 0; Ue < Re.bars.length; Ue++) if (Te >= Re.bars[Ue].sA - 1e-6 && Te <= Re.bars[Ue].sB + 1e-6) return Re.bars[Ue].id;
return null;
}
function Zb(Re, Se) { Re.pts.forEach(function (Te) { Lb("fixa", [Te.xz[0], Se, Te.xz[1]], [Wb(Te.key, Se), Yb(Re, Te.xz)]); }); }
var _b = {};
var $b = String(_.abracDupla || "").split(/[;,\s]+/).filter(function (Re) { return Re; });
Ra.forEach(function (Re) {
["i", "e"].forEach(function (Se) {
Ea.forEach(function (Te) {
var Ue = Xb(Te.k === 0 ? "varredor" : "travessa", Se === "e" ? Re.lineE : Re.lineI, Te.y, { nivel: Te.k, linha: Se });
_b[Re.ti + "|" + Se + "|" + Te.k] = Ue; Zb(Ue, Te.y);
if (Te.piso && $b.length) Ue.pts.forEach(function (Ve) { if ($b.indexOf(Ve.key) >= 0) { Lb("fixa", [Ve.xz[0], Te.y, Ve.xz[1]], [Wb(Ve.key, Te.y), Yb(Ue, Ve.xz)]); yb[yb.length - 1].dupla = true; } });
});
});
});
var ac = 0.15, bc = 0.10, cc = ja ? o.comprPranchaMadeira : o.comprPisoMetalico;
function dc(Re) {
var Se = null, Te = Re + 2 * ac - 1e-9;
for (var Ue = ha.length - 1; Ue >= 0; Ue--) if (ha[Ue] >= Te) { Se = ha[Ue]; break; }
if (Se == null) { Se = ia; ga("Largura de " + g(Re) + " m pede transversal maior que o tubo comercial mais longo (" + g(ia) + " m)."); }
var Ve = Se - Re, We = _.afastamento - 0.05, Xe = We >= 0.10 ? Math.min(Ve - 0.10, We) : 0.10;
if (Ve < 0.20) Xe = Ve / 2;
return { L: Se, bi: Math.max(0.0, Xe), bo: Ve - Math.max(0.0, Xe) };
}
var ec = dc(na);
Ra.forEach(function (Re) {
Re.nos = Re.est.map(function (Se, Te) { return ob[Se].s + (Te === Re.est.length - 1 ? -ac : ac); });
});
function fc(Re) {
var Se = Re.sS, Te = Re.sE, Ue = Re.nos;
var Ve = function (ff) { for (var gf = 0; gf < Ue.length; gf++) if (Math.abs(ff - Ue[gf]) < 0.25 - 1e-9) return false; return true; };
var We = cc.slice().sort(function (ff, gf) { return gf - ff; }), Xe = null, Ye = 0.10, Ze = 0, _e = o.pecas.alcapao.comprimento;
if (ja && Ba === "escada" && !La && Re.ti === 0 && Te - Se >= _e + 1.0) {
var $e = G([Se + _e], Te, Te + 0.10, We, function (ff) { return Ve(ff); }, null);
if ($e) { var af = [{ s0: Se, s1: Se + _e, L: _e }], bf = Se + _e; $e.seq.forEach(function (ff) { af.push({ s0: bf, s1: bf + ff, L: ff }); bf += ff; }); return { cells: af, fim: bf, sobra: bf - Te, usou: 0 }; }
}
Xe = G([Se], Te, Te + 0.10, We, function (ff) { return Ve(ff); }, null);
if (!Xe) { Xe = G([Se], Te, Te + 0.10, We, function () { return true; }, null); Ze = 1; }
var cf = 0.15;
while (!Xe && cf <= 1.0 + 1e-9) { Xe = G([Se], Te, Te + cf, We, function () { return true; }, null); Ze = 2; cf += 0.05; }
if (!Xe) { Xe = H(Se, Te, We); Ze = 2; }
var df = [], ef = Se; Xe.seq.forEach(function (ff) { df.push({ s0: ef, s1: ef + ff, L: ff }); ef += ff; });
return { cells: df, fim: ef, sobra: ef - Te, usou: Ze };
}
function gc(Re, Se) {
var Te = [];
Se.cells.forEach(function (Ve, We) {
Te.push(Ve.s0 + bc, Ve.s1 - bc);
var Xe = (Ve.s1 - bc) - (Ve.s0 + bc), Ye = Math.ceil(Xe / ca.pranchaVaoMax.padrao - 1e-9) - 1;
for (var Ze = 1; Ze <= Ye; Ze++) Te.push(Ve.s0 + bc + Xe * Ze / (Ye + 1));
});
var Ue = Re.nos.map(function (Ve) { return { s: Ve, no: true }; });
Te.forEach(function (Ve) { if (!Re.nos.some(function (We) { return Math.abs(Ve - We) < ac - 1e-9; })) Ue.push({ s: Ve, no: false }); });
Ue.sort(function (Ve, We) { return Ve.s - We.s; });
return Ue;
}
var hc = {}, ic = 0, jc = null;
if (ja) Ra.forEach(function (Re) {
var Se = fc(Re); Se.sup = gc(Re, Se); hc[Re.ti] = Se;
Se.cells.forEach(function (Te, Ue) {
var Ve = Se.sup.filter(function (Ze) { return Ze.s > Te.s0 + 1e-9 && Ze.s < Te.s1 - 1e-9; }).map(function (Ze) { return Ze.s; });
if (!Ve.length) { fa.push({ regra: "NBR 6494 3.1.8", trecho: Re.ti, texto: "Pranchão " + (Ue + 1) + " do trecho " + (Re.ti + 1) + " sem apoio nenhum." }); return; }
var We = Ve[0] - Te.s0, Xe = Te.s1 - Ve[Ve.length - 1], Ye = Math.max(We, Xe); Te.balanco = e(Ye);
if (Ye > ic) { ic = Ye; jc = { trecho: Re.ti, celula: Ue, balanco: Ye }; }
if (Ye > ca.pranchaBalancoMax.padrao + 1e-6) fa.push({ regra: "NBR 6494 3.1.8.4", trecho: Re.ti, celula: Ue, balanco: e(Ye), texto: "Trecho " + (Re.ti + 1) + ", pranchão " + (Ue + 1) + " (" + g(Te.L) + " m): balanço de " + g(Ye) + " m além do apoio — NÃO ATENDE a NBR 6494 (3.1.8.4: máximo 0,20 m)." });
});
if (Se.sobra > 0.10 + 1e-6) ga("Trecho " + (Re.ti + 1) + ": nenhuma combinação de pranchões (1,0 a 3,5 m) fecha a faixa de " + g(Re.sE - Re.sS) + " m com sobra de até 0,10 m; fechou com sobra de " + g(Se.sobra) + " m (balanço fora do limite no pranchão da ponta — o responsável técnico define o complemento).");
});
function kc(Re, Se, Te, Ue) {
var Ve = Ya(Re, Te, Ha), We = Re.ns, Xe = Se.y + ba, Ye = [Ve[0] - We[0] * ec.bi, Xe, Ve[1] - We[1] * ec.bi], Ze = [Ve[0] + We[0] * (na + ec.bo), Xe, Ve[1] + We[1] * (na + ec.bo)];
var _e = Kb("transversal", Ye, Ze, ec.L, "T" + (Gb + 1), { nivel: Se.k, trecho: Re.ti, tipo: Ue });
var $e = [Ve[0] + We[0] * na, Ve[1] + We[1] * na];
Lb("fixa", [Ve[0], Se.y + ba / 2, Ve[1]], [_e.id, Yb(_b[Re.ti + "|i|" + Se.k], Ve)]);
Lb("fixa", [$e[0], Se.y + ba / 2, $e[1]], [_e.id, Yb(_b[Re.ti + "|e|" + Se.k], $e)]);
return _e;
}
var lc = 0;
Ra.forEach(function (Re) {
Ea.forEach(function (Se) {
if (Se.k === 0) return;
if (Se.piso && ja) hc[Re.ti].sup.forEach(function (Te) { kc(Re, Se, Te.s, Te.no ? "no" : "piso"); if (!Te.no) lc++; });
else Re.nos.forEach(function (Te) { kc(Re, Se, Te, "no"); });
});
});
var mc = 0, nc = 0;
Ra.forEach(function (Re) {
var Se = {};
for (var Te = 0; Te < Re.nb; Te++) if (Te === 0 || Te === Re.nb - 1 || Te % Math.round(_.diagCada) === 0) Se[Te] = 1;
Object.keys(Se).forEach(function (Ue) {
var Ve = Number(Ue), We = ob[Re.est[Ve]], Xe = ob[Re.est[Ve + 1]];
for (var Ye = 1; Ye <= ua; Ye++) {
var Ze = Ea[Ye - 1].y, _e = Ea[Ye].y, $e = Ye % 2 === 1;
var af = We.pe, bf = Xe.pe;
var cf = $e ? [af[0], Ze, af[1]] : [bf[0], Ze, bf[1]], df = $e ? [bf[0], _e, bf[1]] : [af[0], _e, af[1]];
var ef = nb($e ? af : bf), ff = nb($e ? bf : af);
var gf = Nb("diagonal", cf, df, "D" + (Gb + 1), { nivel: Ye, trecho: Re.ti });
Lb("giratoria", cf, [gf.id, Wb(ef.key, Ze)]);
Lb("giratoria", df, [gf.id, Wb(ff.key, _e)]);
mc++;
}
});
});
if (_.diagTransv) ob.forEach(function (Re) {
if (Re.outerOnly || Re.id % 2 !== 0) return;
var Se = vb.some(function (_e) { return _e.st === Re; });
for (var Te = 1; Te <= ua; Te++) {
if (!Se && Aa[Te - 1]) continue;
var Ue = Ea[Te - 1].y, Ve = Ea[Te].y, We = Te % 2 === 1;
var Xe = We ? [Re.pi[0], Ue, Re.pi[1]] : [Re.pe[0], Ue, Re.pe[1]], Ye = We ? [Re.pe[0], Ve, Re.pe[1]] : [Re.pi[0], Ve, Re.pi[1]];
var Ze = Nb("diagonalTransv", Xe, Ye, "DT" + (Gb + 1), { nivel: Te, estacao: Re.id });
Lb("giratoria", Xe, [Ze.id, Wb(nb(We ? Re.pi : Re.pe).key, Ue)]);
Lb("giratoria", Ye, [Ze.id, Wb(nb(We ? Re.pe : Re.pi).key, Ve)]);
nc++;
}
});
var oc = {};
function pc(Re, Se, Te) {
[[xa(Te) + _.guarda, "guarda"], [xa(Te) + _.intermediaria, "intermediaria"]].forEach(function (Ue) {
var Ve = Se === "e" ? Re.lineEg : Re.lineI; if (Ve.length < 2) return;
var We = Xb(Ue[1], Ve, Ue[0], { nivel: Te, linha: Se });
Zb(We, Ue[0]);
oc[Re.ti + "|" + Se + "|" + Te + "|" + Ue[1]] = We;
});
}
function qc(Re, Se) {
var Te = nb(Re.st.pi), Ue = nb(Re.st.pe);
[[xa(Se) + _.guarda, "guarda"], [xa(Se) + _.intermediaria, "intermediaria"]].forEach(function (Ve) {
var We = Nb(Ve[1], [Re.st.pi[0], Ve[0], Re.st.pi[1]], [Re.st.pe[0], Ve[0], Re.st.pe[1]], "C" + (Gb + 1), { nivel: Se, cabeceira: true });
Lb("fixa", [Re.st.pi[0], Ve[0], Re.st.pi[1]], [Wb(Te.key, Ve[0]), We.id]);
Lb("fixa", [Re.st.pe[0], Ve[0], Re.st.pe[1]], [Wb(Ue.key, Ve[0]), We.id]);
});
}
za.forEach(function (Re) {
Ra.forEach(function (Se) { pc(Se, "e", Re); if (_.guardaInterno) pc(Se, "i", Re); });
vb.forEach(function (Se) { qc(Se, Re); });
});
if (_.posteGuarda) za.forEach(function (Re) {
Ra.forEach(function (Se) {
["e"].concat(_.guardaInterno ? ["i"] : []).forEach(function (Te) {
var Ue = Te === "e" ? Se.lineEg : Se.lineI; if (Ue.length < 2) return;
var Ve = oc[Se.ti + "|" + Te + "|" + Re + "|guarda"], We = oc[Se.ti + "|" + Te + "|" + Re + "|intermediaria"], Xe = _b[Se.ti + "|" + Te + "|" + Re];
for (var Ye = 0; Ye + 1 < Ue.length; Ye++) {
var Ze = Ue[Ye].xz, _e = Ue[Ye + 1].xz, $e = [(Ze[0] + _e[0]) / 2, (Ze[1] + _e[1]) / 2], af = Ea[Re].y, bf = xa(Re) + _.guarda + 0.05, cf = bf - af, df = null;
for (var ef = ha.length - 1; ef >= 0; ef--) if (ha[ef] >= cf - 1e-9) { df = ha[ef]; break; }
if (df == null) df = ia;
var ff = Kb("posteGuarda", [$e[0], bf - df, $e[1]], [$e[0], bf, $e[1]], df, "G" + (Gb + 1), { nivel: Re, linha: Te });
Lb("fixa", [$e[0], af, $e[1]], [ff.id, Yb(Xe, $e)]);
Lb("fixa", [$e[0], xa(Re) + _.guarda, $e[1]], [ff.id, Yb(Ve, $e)]);
Lb("fixa", [$e[0], xa(Re) + _.intermediaria, $e[1]], [ff.id, Yb(We, $e)]);
}
});
});
});
var rc = null, sc = {};
if (_.tela && _.travaTopo) {
var tc = Infinity;
lb.forEach(function (Re) { var Se = Fb[Re.key]; if (!Se || !Se.length) return; if (Re.outer || (Rb && Re.inner)) tc = Math.min(tc, Se[Se.length - 1].y1); });
rc = f((isFinite(tc) ? tc : Ob) - 0.10);
if (Rb && Qb == null) Sb.push("ancTopo: confirmar pelo RT que há onde ancorar a " + g(rc) + " m (face/estrutura existente até essa cota); informe faceAte.");
Ra.forEach(function (Re) {
var Se = Re.lineEg; if (Se.length < 2) return;
var Te = Xb("travaTopo", Se, rc, { nivel: ua, linha: "e" });
Zb(Te, rc); sc[Re.ti + "|e"] = Te;
if (Rb && Re.lineI.length >= 2) { var Ue = Xb("travaTopo", Re.lineI, rc, { nivel: ua, linha: "i" }); Zb(Ue, rc); sc[Re.ti + "|i"] = Ue; }
if (Rb) Re.nos.forEach(function (Ve) {
var We = Ya(Re, Ve, Ha), Xe = Re.ns, Ye = [We[0] - Xe[0] * ec.bi, rc, We[1] - Xe[1] * ec.bi], Ze = [We[0] + Xe[0] * (na + ec.bo), rc, We[1] + Xe[1] * (na + ec.bo)];
var _e = Kb("transversalTopo", Ye, Ze, ec.L, "TT" + (Gb + 1), { nivel: ua, trecho: Re.ti, tipo: "topo" });
var $e = [We[0] + Xe[0] * na, We[1] + Xe[1] * na];
Lb("fixa", [We[0], rc - ba / 2, We[1]], [_e.id, Yb(sc[Re.ti + "|i"], We)]);
Lb("fixa", [$e[0], rc - ba / 2, $e[1]], [_e.id, Yb(sc[Re.ti + "|e"], $e)]);
});
});
}
var uc = Math.ceil(o.pecas.alcapao.largura / ka - 1e-9);
var vc = Ba === "escada";
var wc = vc ? Math.max(0, Math.min(1, d(_.acessoPos, 0))) * kb : -1, xc = 0, yc = 0, zc = -1;
if (wc >= 0) {
for (Sa = 0; Sa < Na; Sa++) if (wc <= Ra[Sa].cumIni + Ra[Sa].L + 1e-9 || Sa === Na - 1) { xc = Sa; break; }
yc = Math.max(Ra[xc].sS, Math.min(Ra[xc].sE, wc - Ra[xc].cumIni));
}
function Ac(Re) {
if (ja) return hc[Re.ti].cells;
var Se = [];
pb.filter(function (Te) { return Te.trecho === Re.ti; }).forEach(function (Te) {
var Ue = Te.spanI - 1e-6, Ve = null; for (var We = 0; We < cc.length; We++) if (cc[We] >= Ue && cc[We] - Te.spanI <= 0.05 + 1e-6) { Ve = cc[We]; break; }
if (Ve == null) { Ve = cc[0]; ga("Piso metálico só em vão de 2,00 m; use madeira ou ajuste o vão (aqui " + g(Te.spanI) + " m)."); }
Se.push({ s0: Te.s0, s1: Te.s1, L: Ve, centro: (Te.s0 + Te.s1) / 2 });
});
return Se;
}
if (vc && ma < uc + 1) ga("Poucos pranchões na largura (" + ma + ") para o alçapão de 0,60 m + piso: aumente os pranchões ou mude o acesso.");
var Bc = {}; Ra.forEach(function (Re) { Bc[Re.ti] = Ac(Re); });
if (wc >= 0) { var Cc = Bc[xc]; for (var Dc = 0; Dc < Cc.length; Dc++) if (yc <= Cc[Dc].s1 + 1e-9) { zc = Dc; break; } if (zc < 0) zc = Cc.length - 1; }
var Ec = Ha + ba / 2 + 0.005 + uc * ka / 2, Fc = null, Gc = {};
function Hc(Re) { for (var Se = 0; Se < cc.length; Se++) if (Math.abs(cc[Se] - Re) < 1e-6) return true; return false; }
function Ic(Re, Se, Te) {
var Ue = ba / 2 + 0.016 + 0.01, Ve = null;
[-1, 1].forEach(function (We) {
var Xe = Ya(Re, Se.sf + We * 0.2, Se.latF), Ye = Ya(Re, Se.sf + We * 0.2, Se.latT), Ze = [Xe[0], Se.yf, Xe[1]], _e = [Ye[0], Se.yt, Ye[1]];
xb.concat(Te).forEach(function ($e) { if (Ve) return; var af = l(Ze, _e, $e.a, $e.b); if (af < Ue) Ve = { lance: Se.k, barra: $e.id, papel: $e.papel, d: af }; });
});
return Ve;
}
function Jc(Re, Se) {
var Te = Ra[Re], Ue = Bc[Re][Se], Ve = Ue.s0, We = Ue.s0 + Ue.L, Xe = o.pecas.escadaMao, Ye = Xe.anguloAlvo * m, Ze = ca.escadaUltrapassa.padrao, _e = o.pecas.alcapao.comprimento;
var $e = va / Math.tan(Ye), af = (va + Ze) / Math.sin(Ye), bf = Math.ceil(af / Xe.passoCompr - 1e-9) * Xe.passoCompr, cf = false, df = Ve, ef = We;
var ff = (Ve + We) / 2, gf = 0; for (var hf = 0; hf + 1 < Te.est.length; hf++) if (ob[Te.est[hf]].s <= ff + 1e-9) gf = hf;
gf = Math.min(gf, Te.est.length - 2); var jf = ob[Te.est[gf]].s, kf = ob[Te.est[gf + 1]].s;
if (ja && Ue.L >= _e - 1e-9) {
var lf = 1e9;
[0].concat(cc).forEach(function (Ef) {
var Ff = Ve + Ef, Gf = We - Ff - _e; if (Gf < -1e-9 || !(Gf < 1e-6 || Hc(Gf))) return;
var Hf = Math.abs(Ff + _e / 2 - ff); if (Hf < lf - 1e-9) { lf = Hf; df = Ff; ef = Ff + _e; cf = true; }
});
}
var mf = Ec + $e, nf = mf - bf * Math.cos(Ye), pf = [], qf = {}, rf, sf;
if (cf) [df, ef].forEach(function (Ef) { if (Ef - Ve < 1e-6 || We - Ef < 1e-6) return; for (var Ff = 1; Ff <= ua; Ff++) [Ef - 0.10, Ef + 0.10].forEach(function (Gf) { var Hf = Ea[Ff].y + ba, If = Ya(Te, Gf, Ha - ec.bi), Jf = Ya(Te, Gf, Ha + na + ec.bo); pf.push({ a: [If[0], Hf, If[1]], b: [Jf[0], Hf, Jf[1]], papel: "transversal (junção da portinhola)", id: "virt" }); }); });
for (var tf = 1; tf < ua; tf++) if (!Aa[tf]) [jf, kf].forEach(function (Ef) {
var Ff = null; for (var Gf = 0; Gf < Te.est.length; Gf++) if (Math.abs(ob[Te.est[Gf]].s - Ef) < 1e-6) Ff = ob[Te.est[Gf]];
if (Ff) [_.guarda, _.intermediaria].forEach(function (Hf) { pf.push({ a: [Ff.pi[0], xa(tf) + Hf, Ff.pi[1]], b: [Ff.pe[0], xa(tf) + Hf, Ff.pe[1]], papel: "guarda-corpo do patamar", id: "virt" }); });
});
var uf = [], vf = (df + ef) / 2, wf = (ef - df) / 2 - 0.25, xf = null;
for (rf = 1; rf <= ua; rf++) {
var yf = rf % 2 === 1 ? -1 : 1, zf = [yf * 0.6, -yf * 0.6, yf * 0.3, -yf * 0.3, 0, yf * 0.9, -yf * 0.9], Af = null;
for (sf = 0; sf < zf.length && !Af; sf++) {
if (Math.abs(zf[sf]) > wf + 1e-9) continue;
var Bf = { k: rf, dir: zf[sf] > 1e-9 ? 1 : (zf[sf] < -1e-9 ? -1 : 0), sf: vf + zf[sf], latF: mf, latT: nf, yf: (rf - 1) * va, yt: (rf - 1) * va + bf * Math.sin(Ye), Lc: bf, Lreq: af, run: $e, h0: df, h1: ef };
if (!Ic(Te, Bf, pf)) Af = Bf;
else if (sf === 0 || !uf[rf - 1]) uf[rf - 1] = Bf;
}
if (!Af) { Af = uf[rf - 1] || { k: rf, dir: 1, sf: vf, latF: mf, latT: nf, yf: (rf - 1) * va, yt: (rf - 1) * va + bf * Math.sin(Ye), Lc: bf, Lreq: af, run: $e, h0: df, h1: ef }; xf = Ic(Te, Af, pf) || xf; }
var Cf = Ya(Te, Af.sf, mf), Df = Ya(Te, Af.sf, nf); Af.a = Cf; Af.b = Df; uf[rf - 1] = Af;
}
return { lances: uf, zig: cf, cat: cf, Lh: ef - df, ti: Re, ix: Se, T0: Te, c: Ue, th: Ye, virt: pf, hit: xf };
}
function Kc(Re) { return Re.hit; }
if (vc) {
var Lc = [], Mc = function (Re) { return La || Re > 0; }, Nc = function (Re) { return La || Re < Na - 1; }, Oc = d(_.acessoPos, 0) === 0;
if (Oc) {
for (var Pc = 0; Pc < Na; Pc++) { var Qc = Bc[Pc]; for (var Rc = 0; Rc < Qc.length; Rc++) if (!(Rc === 0 && Mc(Pc)) && !(Rc === Qc.length - 1 && Nc(Pc))) Lc.push([Pc, Rc]); }
if (!Lc.length) { Lc.push([xc, Math.max(0, zc)]); ga("Todos os vãos são de canto: a escada ficou no vão " + (Math.max(0, zc) + 1) + " do trecho " + (xc + 1) + " (confirmar com o responsável técnico)."); }
} else {
Lc.push([xc, Math.max(0, zc)]);
var Sc = Bc[xc], Tc = []; for (var Uc = 0; Uc < Sc.length; Uc++) if (Uc !== zc) Tc.push(Uc);
Tc.sort(function (Re, Se) { return Math.abs(Re - zc) - Math.abs(Se - zc) || Re - Se; }); Tc.forEach(function (Re) { Lc.push([xc, Re]); });
}
var Vc = null, Wc = [], Xc = null;
for (var Yc = 0; Yc < Lc.length && !Vc; Yc++) {
var Zc = Jc(Lc[Yc][0], Lc[Yc][1]), _c = Kc(Zc);
if (_c) { Wc.push("vão " + (Lc[Yc][1] + 1) + " (" + _c.papel + " " + _c.barra + " a " + g(_c.d, 3) + " m da escada)"); continue; }
if (Zc.cat || !ja) Vc = Zc; else if (!Xc) Xc = Zc;
}
if (!Vc && Xc) { Vc = Xc; ga("Nenhum vão tem pranchão de 2,50 m ou mais para a portinhola de catálogo (0,60 × 2,50 m, F04): aumente o vão ou o comprimento do pranchão — a portinhola ficou do comprimento do pranchão do vão " + (Xc.ix + 1) + " (" + g(Xc.c.L) + " m), a confirmar com a locadora."); }
if (!Vc) { Vc = Jc(Lc[0][0], Lc[0][1]); ga("A escada de acesso encosta em tubo do andaime em todos os vãos tentados (" + Wc.join("; ") + "): o responsável técnico define o vão."); }
else if (Wc.length) ga("Escada de acesso deslocada: " + Wc.join("; ") + ".");
Fc = Vc; xc = Fc.ti; zc = Fc.ix; Fc.lances.forEach(function (Re) { Gc[Re.k] = Re; });
if (!ja) ga("Piso metálico no vão de acesso: a portinhola de catálogo é de madeira (0,60 × 2,50 m); a locadora confirma a peça do piso metálico.");
}
var $c = 0, ad = 0;
function bd(Re, Se, Te, Ue, Ve, We) {
var Xe = xa(Se) - la / 2, Ye = Ha + ba / 2 + 0.005 + ka / 2 + Ue * ka, Ze = Ya(Re, Ve, Ye), _e = Ya(Re, We, Ye), $e = Bc[Re.ti][Te];
var af = { id: "P" + (++Ib), tipo: ja ? "madeira" : "metalico", cod: ja ? "pranchaMadeira" : "pisoMetalico", nivel: Se, trecho: Re.ti, celula: Te, slot: Ue,
a: [f(Ze[0]), f(Xe), f(Ze[1])], b: [f(_e[0]), f(Xe), f(_e[1])], L: f(We - Ve), larg: ka, esp: la, yTopo: f(xa(Se)), balanco: $e.balanco == null ? null : $e.balanco };
if (!Aa[Se]) af.patamar = true;
zb.push(af); $c += (We - Ve) * ka;
if (ja) { Lb("prancha", af.a, [af.id]); Lb("prancha", af.b, [af.id]); }
return af;
}
function cd(Re, Se, Te, Ue) {
var Ve = Gc[Ue], We = xa(Ue) - la / 2, Xe = Ya(Re, Ve.h0, Ec), Ye = Ya(Re, Ve.h1, Ec);
zb.push({ id: "P" + (++Ib), tipo: "alcapao", cod: "alcapao", nivel: Ue, trecho: Re.ti, celula: Te + "h", slot: 0, a: [f(Xe[0]), f(We), f(Xe[1])], b: [f(Ye[0]), f(We), f(Ye[1])], L: f(Ve.h1 - Ve.h0), larg: o.pecas.alcapao.largura, esp: la, yTopo: f(xa(Ue)), lance: Ue, patamar: !Aa[Ue] });
if (Fc.zig) {
[[Se.s0, Ve.h0], [Ve.h1, Se.s0 + Se.L]].forEach(function (Ze) {
if (Ze[1] - Ze[0] < 1e-6) return;
for (var _e = 0; _e < uc; _e++) { var $e = bd(Re, Ue, Te, _e, Ze[0], Ze[1]); $e.macico = true; $e.celula = Te + "m" + (Ze[0] > Ve.h0 ? "2" : "1"); }
});
[Ve.h0, Ve.h1].forEach(function (Ze) {
if (Ze - Se.s0 < 1e-6 || Se.s0 + Se.L - Ze < 1e-6) return;
kc(Re, Ea[Ue], Ze - 0.10, "piso"); kc(Re, Ea[Ue], Ze + 0.10, "piso"); lc += 2;
});
}
}
za.forEach(function (Re) {
Ra.forEach(function (Se) {
Bc[Se.ti].forEach(function (Te, Ue) {
var Ve = vc && Se.ti === xc && Ue === zc;
for (var We = 0; We < ma; We++) {
if (Ve && We < uc) continue;
bd(Se, Re, Ue, We, Te.s0, Te.s0 + Te.L);
}
if (Ve) cd(Se, Te, Ue, Re);
});
});
});
if (fa.length) ga(fa.length + " pranchão(ões) fora da regra da NBR 6494 (3.1.8 / 3.1.8.4). Primeiro: " + fa[0].texto);
var dd = ha.filter(function (Re) { return Re <= 4 + 1e-9; });
function ed(Re) { for (var Se = dd.length - 1; Se >= 0; Se--) if (dd[Se] >= Re - 1e-6) return dd[Se]; return null; }
var fd = 0;
function gd(Re, Se, Te, Ue) {
var Ve = j(Te[0] - Se[0], Te[1] - Se[1]), We = ed(Ve);
if (We == null) { We = dd.length ? dd[0] : 4; ga("Rodapé de " + g(Ve) + " m maior que a tábua comercial de 4 m: divida o vão."); }
var Xe = [(Te[0] - Se[0]) / Ve, (Te[1] - Se[1]) / Ve], Ye = [(Se[0] + Te[0]) / 2, (Se[1] + Te[1]) / 2];
var Ze = { id: "RD" + (++fd), cod: "rodapeMadeira", nivel: Re, a: [f(Ye[0] - Xe[0] * We / 2), f(xa(Re) + _.rodape / 2), f(Ye[1] - Xe[1] * We / 2)], b: [f(Ye[0] + Xe[0] * We / 2), f(xa(Re) + _.rodape / 2), f(Ye[1] + Xe[1] * We / 2)],
L: We, alt: _.rodape, esp: _.rodapeEsp, yTopo: f(xa(Re) + _.rodape), cabeceira: !!Ue };
Ab.push(Ze);
[Se, Te].forEach(function (_e) { for (var $e = 0; $e < 2; $e++) Lb("rodape", [_e[0], xa(Re) + _.rodape / 2, _e[1]], [Ze.id]); });
return Ze;
}
var hd = ba / 2 + _.rodapeEsp / 2;
za.forEach(function (Re) {
Ra.forEach(function (Se) {
[["e", Se.lineEg, -1]].concat(_.guardaInterno ? [["i", Se.lineI, 1]] : []).forEach(function (Te) {
var Ue = Te[1], Ve = Te[2];
for (var We = 0; We + 1 < Ue.length; We++) gd(Re, [Ue[We].xz[0] + Se.ns[0] * Ve * hd, Ue[We].xz[1] + Se.ns[1] * Ve * hd], [Ue[We + 1].xz[0] + Se.ns[0] * Ve * hd, Ue[We + 1].xz[1] + Se.ns[1] * Ve * hd], false);
});
});
vb.forEach(function (Se, Te) {
var Ue = Te === 0 ? 1 : -1;
gd(Re, [Se.st.pi[0] + Se.T0.u[0] * Ue * hd, Se.st.pi[1] + Se.T0.u[1] * Ue * hd], [Se.st.pe[0] + Se.T0.u[0] * Ue * hd, Se.st.pe[1] + Se.T0.u[1] * Ue * hd], true);
});
});
lb.forEach(function (Re, Se) {
var Te = Ra[Re.trecho], Ue = { id: "BS" + (Se + 1), cod: _.base === "rodizio" ? "rodizio" : (_.base === "fixa" ? "baseFixa" : "baseRegulavel"), tipo: _.base, pos: [Re.x, sa, Re.z], y0: sa, h: ra, rosca: qa, poste: Re.key };
Bb.push(Ue);
Lb("base", [Re.x, sa + ra / 2, Re.z], [Wb(Re.key, ta + 0.01), Ue.id]);
if (sa > 0) Cb.push({ id: "CL" + (Se + 1), cod: "calco", pos: [Re.x, sa / 2, Re.z], L: 0.5, larg: o.pecas.pranchaMadeira.largura, esp: sa, u: [Te.u[0], Te.u[1]], base: Ue.id });
});
if (_.ancoragem === "tubo") {
var id = null;
for (var jd = 1; jd <= ua; jd++) if (Ea[jd].y >= 2.0 - 1e-9) { id = jd; break; }
var kd = []; if (id != null) for (var ld = Ea[id].y; ld <= Ga + 1e-9; ld += _.ancV) kd.push(ld);
var md = {}; kd.forEach(function (Re) { var Se = 1, Te = Infinity; for (var Ue = 1; Ue <= ua; Ue++) { var Ve = Math.abs(Ea[Ue].y - Re); if (Ve < Te - 1e-9) { Te = Ve; Se = Ue; } } md[Se] = true; });
md[ua] = true;
var nd = Object.keys(md).map(Number).sort(function (Re, Se) { return Re - Se; }), od = {};
var pd = ob.filter(function (Re) { return !Re.outerOnly && Re.s >= -1e-6 && Re.s <= Ra[Re.trecho].L + 1e-6; });
nd.forEach(function (Re, Se) {
var Te = (Se % 2) * _.ancH / 2;
for (var Ue = Te; Ue <= kb + 1e-9; Ue += _.ancH) {
var Ve = null, We = Infinity;
pd.forEach(function (cf) { var df = Math.abs(cf.cum - Ue); if (df < We - 1e-9) { We = df; Ve = cf; } });
if (Ve == null) continue;
var Xe = nb(Ve.pi).key;
if (od[Xe + "|" + Re]) continue;
od[Xe + "|" + Re] = true;
var Ye = Ra[Ve.trecho], Ze = Ea[Re].y + ba, _e = [Ve.pi[0] - Ye.ns[0] * _.afastamento, Ve.pi[1] - Ye.ns[1] * _.afastamento];
var $e = null; for (var af = ha.length - 1; af >= 0; af--) if (ha[af] >= _.afastamento + 0.15 - 1e-9) { $e = ha[af]; break; }
if ($e == null) $e = ia;
var bf = Kb("ancoragem", [_e[0], Ze, _e[1]], [_e[0] + Ye.ns[0] * $e, Ze, _e[1] + Ye.ns[1] * $e], $e, "A" + (Gb + 1), { nivel: Re, estacao: Ve.id });
Lb("fixa", [Ve.pi[0], Ze, Ve.pi[1]], [bf.id, Wb(Xe, Ze)]);
Lb("fixa", [Ve.pi[0], Ea[Re].y + ba / 2, Ve.pi[1]], [bf.id, Yb(_b[Ve.trecho + "|i|" + Re], Ve.pi)]);
Db.push({ id: "AN" + (Db.length + 1), barra: bf.id, estacao: Ve.id, nivel: Re, y: f(Ze), olhal: { tipo: "olhal", carga: null, cod: "olhal", pos: [f(_e[0]), f(Ze), f(_e[1])] } });
}
});
if (Rb && rc != null) Db.filter(function (Re) { return Re.nivel === ua && !Re.topo; }).slice().forEach(function (Re) {
var Se = ob[Re.estacao], Te = Ra[Se.trecho], Ue = nb(Se.pi).key, Ve = xb.filter(function (Ye) { return Ye.id === Re.barra; })[0], We = sc[Te.ti + "|i"];
if (!Ve || !We) return;
var Xe = Kb("ancoragem", [Ve.a[0], rc, Ve.a[2]], [Ve.b[0], rc, Ve.b[2]], Ve.L, "A" + (Gb + 1), { nivel: ua, estacao: Re.estacao, topo: true });
Lb("fixa", [Se.pi[0], rc, Se.pi[1]], [Xe.id, Wb(Ue, rc)]);
Lb("fixa", [Se.pi[0], rc - ba / 2, Se.pi[1]], [Xe.id, Yb(We, Se.pi)]);
Db.push({ id: "AN" + (Db.length + 1), barra: Xe.id, estacao: Re.estacao, nivel: ua, y: f(rc), topo: true, olhal: { tipo: "olhal", carga: null, cod: "olhal", pos: [f(Ve.a[0]), f(rc), f(Ve.a[2])] } });
});
} else if (La) ga("Anel fechado sem ancoragem: o responsável técnico confirma a estabilidade.");
var qd = { pedido: _.acesso, modo: Ba, motivo: Ca, notas: [], plataformas: [], fixacoes: [], cancelas: [], regras: [] };
var rd = null;
if (Ba === "escada" && Fc) {
var sd = o.pecas.escadaMao, td = Ra[xc];
Fc.lances.forEach(function (Re) {
var Se = Re.Lc - 0.30, Te = Math.max(2, Math.ceil(Se / 0.30 - 1e-9));
Eb.push({ id: "AC" + Re.k, tipo: "escada", cod: "escadaMao", nivel: Re.k, lance: Re.k, trecho: xc, celula: zc, externa: false, larg: sd.largura, L: f(Re.Lc), Lnec: f(Re.Lreq),
angulo: sd.anguloAlvo, ultrapasse: f(Re.yt - xa(Re.k)), degrausEntre: [0.25, 0.30], degrau: f(Se / Te), nDegraus: Te, dir: Re.dir, fixada: { base: true, topo: true },
a: [f(Re.a[0]), f(Re.yf), f(Re.a[1])], b: [f(Re.b[0]), f(Re.yt), f(Re.b[1])], u: [f(-td.ns[0]), f(-td.ns[1])], inclinaAtravesDaLargura: true });
});
qd.regras.push("NR-18 18.12.14 a", "NR-18 18.8.6.13", "NR-18 18.8.2 b");
var ud = Bc[xc][zc];
for (var vd = 1; vd < ua; vd++) {
if (Aa[vd]) continue;
for (var wd = uc; wd < ma; wd++) bd(td, vd, zc, wd, ud.s0, ud.s0 + ud.L).patamar = true;
cd(td, ud, zc, vd);
var xd = ud.s0 + ud.L / 2, yd = 0;
for (var zd = 0; zd + 1 < td.est.length; zd++) if (ob[td.est[zd]].s <= xd + 1e-9) yd = zd;
yd = Math.min(yd, td.est.length - 2);
var Ad = ob[td.est[yd]], Bd = ob[td.est[yd + 1]], Cd = nb(Ad.pe), Dd = nb(Bd.pe), Ed = nb(Ad.pi), Fd = nb(Bd.pi);
[[xa(vd) + _.guarda, "guarda"], [xa(vd) + _.intermediaria, "intermediaria"]].forEach(function (Re) {
var Se = Nb(Re[1], [Ad.pe[0], Re[0], Ad.pe[1]], [Bd.pe[0], Re[0], Bd.pe[1]], "G" + (Gb + 1), { nivel: vd, patamar: true });
Lb("fixa", [Ad.pe[0], Re[0], Ad.pe[1]], [Se.id, Wb(Cd.key, Re[0])]); Lb("fixa", [Bd.pe[0], Re[0], Bd.pe[1]], [Se.id, Wb(Dd.key, Re[0])]);
[[Ad, Ed, Cd], [Bd, Fd, Dd]].forEach(function (Te) {
var Ue = Nb(Re[1], [Te[0].pi[0], Re[0], Te[0].pi[1]], [Te[0].pe[0], Re[0], Te[0].pe[1]], "G" + (Gb + 1), { nivel: vd, patamar: true });
Lb("fixa", [Te[0].pi[0], Re[0], Te[0].pi[1]], [Ue.id, Wb(Te[1].key, Re[0])]); Lb("fixa", [Te[0].pe[0], Re[0], Te[0].pe[1]], [Ue.id, Wb(Te[2].key, Re[0])]);
});
});
gd(vd, [Ad.pe[0] - td.ns[0] * hd, Ad.pe[1] - td.ns[1] * hd], [Bd.pe[0] - td.ns[0] * hd, Bd.pe[1] - td.ns[1] * hd], false);
[[Ad, 1], [Bd, -1]].forEach(function (Re) { gd(vd, [Re[0].pi[0] + td.u[0] * Re[1] * hd, Re[0].pi[1] + td.u[1] * Re[1] * hd], [Re[0].pe[0] + td.u[0] * Re[1] * hd, Re[0].pe[1] + td.u[1] * Re[1] * hd], false); });
qd.notas.push("Patamar de acesso no levante " + vd + " (sem piso de trabalho): piso do vão, portinhola e guarda-corpo nos três lados.");
}
qd.notas.push("Portinhola de catálogo de " + g(Fc.Lh) + " × 0,60 m (F04); a escada se inclina através da largura e o pé do lance de cima fica na faixa de piso maciço.");
qd.notas.push("Portinhola fechada após a passagem (NR-18 18.12.14; boa prática de checklist).");
} else if (Ba === "marinheiro") {
var Gd = o.pecas.escadaMarinheiro, Hd = 1.15, Id = Ga + Hd, Jd = Id <= 10 + 1e-9 ? 1 : Math.ceil(Id / 6 - 1e-9), Kd = Id / Jd;
var Ld = vb.length ? vb[0] : { T0: Ra[0], st: ob[Ra[0].est[0]] }, Md = Ld.T0, Nd = [-Md.u[0], -Md.u[1]];
var Od = [(Ld.st.pi[0] + Ld.st.pe[0]) / 2 + Nd[0] * (0.30 + ba), (Ld.st.pi[1] + Ld.st.pe[1]) / 2 + Nd[1] * (0.30 + ba)], Pd = 0;
for (var Qd = 0; Qd < Jd; Qd++) {
var Rd = Qd * Kd, Sd = (Qd + 1) * Kd, Td = Jd === 1 ? 0 : (Qd % 2 === 0 ? -0.35 : 0.35), Ud = [Od[0] + Md.ns[0] * Td, Od[1] + Md.ns[1] * Td];
var Vd = Math.ceil((Sd - Rd) / Gd.modulo - 1e-9);
for (var Wd = 0; Wd < Vd; Wd++) {
var Xd = Rd + Wd * Gd.modulo, Yd = Math.min(Xd + Gd.modulo, Sd);
Eb.push({ id: "AC" + (++Pd), tipo: "marinheiro", cod: "escadaMarinheiro", modulo: Pd, lance: Qd + 1, larg: Gd.largura, L: f(Yd - Xd), a: [f(Ud[0]), f(Xd), f(Ud[1])], b: [f(Ud[0]), f(Yd), f(Ud[1])], u: [f(Nd[0]), f(Nd[1])], nivel: Math.min(ua, Math.max(1, Math.ceil(Yd / va - 1e-9))), eixo: f(Td), primeiraBarra: 0.15, afastamento: f(0.30 + ba / 2) });
}
if (Qd < Jd - 1) qd.plataformas.push({ y: f(Sd), largura: 0.60, profundidade: 0.60, guardaCorpo: true, centro: [f(Od[0] + Nd[0] * 0.30), f(Od[1] + Nd[1] * 0.30)], cod: "plataformaDescanso" });
}
for (var Zd = 3.0; Zd < Id - 1e-9; Zd += 3.0) qd.fixacoes.push(f(Zd));
qd.fixacoes.push(f(Ga));
qd.marinheiro = { alturaTotal: f(Id), lances: Jd, alturaLance: f(Kd), ultrapasse: Hd, eixosParalelos: Jd > 1 ? 0.70 : null, primeiraBarra: 0.15, afastamento: f(0.30 + ba / 2) };
qd.regras.push("NR-18 18.8.6.2", "NR-18 18.8.6.3");
qd.notas.push("SPIQ obrigatório acima de 2 m na escada marinheiro (NR-18 18.8.6.3).");
qd.notas.push("Abertura no guarda-corpo da cabeceira para a chegada ao piso do topo (cancela): confirmar com o responsável técnico.");
qd.cancelas.push({ nivel: ua, cod: "cancela", local: "cabeceira" });
} else if (Ba === "coletiva") {
var _d = o.pecas.escadaColetiva, $d = d(_.acessoPos, 0) < 0.5, ae = $d ? vb[0] : vb[1], be = ae.T0, ce = ae.st, de = $d ? [-be.u[0], -be.u[1]] : [be.u[0], be.u[1]], ee = be.ns;
var fe = xb.length, ge = yb.length, he = 0.30, ie = Math.ceil((1.40 - ba - 0.01) / ka - 1e-9), je = Math.max(na, ie * ka + ba + 0.01), ke = va / 2;
var le = Math.ceil(ke / _d.espelhoMax - 1e-9), me = ke / le, ne = (le - 1) * _d.pisoMin;
var oe = 1.30, pe = oe + ne, qe = [0, 1.10, pe + 0.20, pe + 1.30], re = qe[3];
function Pw(Re, Se) { return [ce.pi[0] + de[0] * (he + Re) + ee[0] * Se, ce.pi[1] + de[1] * (he + Re) + ee[1] * Se]; }
var se = {}, te = {}, ue = [];
for (var ve = 0; ve <= 2 * ua; ve++) ue.push({ j: ve, yPiso: ve * ke, y: ve === 0 ? wa : ve * ke - la - 1.5 * ba });
function okEmenda(Re) { for (var Se = 0; Se < ue.length; Se++) if (Math.abs(Re - ue[Se].y) < 0.30 - 1e-9) return false; return true; }
var we = Ga + _.guarda + 0.05;
qe.forEach(function (Re, Se) {
[0, je].forEach(function (Te, Ue) {
var Ve = Pw(Re, Te), We = "TW" + Se + Ue, Xe = G([ta], we, we + _.pontaMax, ha.slice(), function ($e) { return okEmenda($e); }, null) || G([ta], we, we + _.pontaMax, ha.slice(), function () { return true; }, null) || H(ta, we, ha);
var Ye = ta, Ze = [];
Xe.seq.forEach(function ($e, af) { var bf = Kb("montante", [Ve[0], Ye, Ve[1]], [Ve[0], Ye + $e, Ve[1]], $e, "MT" + We, { poste: We, linha: Ue ? "e" : "i", torre: true }); Ze.push({ id: bf.id, y0: Ye, y1: Ye + $e }); Ye += $e; });
for (var _e = 0; _e + 1 < Ze.length; _e++) Lb("luva", [Ve[0], Ze[_e].y1, Ve[1]], [Ze[_e].id, Ze[_e + 1].id]);
se[Se + "|" + Ue] = { key: We, xz: Ve, bars: Ze };
});
});
function twNoPoste(Re, Se, Te) { var Ue = se[Re + "|" + Se].bars; for (var Ve = 0; Ve < Ue.length; Ve++) if (Te >= Ue[Ve].y0 - 1e-6 && Te <= Ue[Ve].y1 + 1e-6) return Ue[Ve].id; return null; }
function twLongo(Re, Se, Te, Ue, Ve, We) {
var Xe = se[Te + "|" + Se].xz, Ye = se[Ue + "|" + Se].xz, Ze = Nb(Re, [Xe[0], Ve, Xe[1]], [Ye[0], Ve, Ye[1]], "L" + (Gb + 1), We);
Lb("fixa", [Xe[0], Ve, Xe[1]], [Ze.id, twNoPoste(Te, Se, Ve)]); Lb("fixa", [Ye[0], Ve, Ye[1]], [Ze.id, twNoPoste(Ue, Se, Ve)]);
return Ze;
}
ue.forEach(function (Re) {
var Se = Re.j === 0 ? "varredor" : "travessa";
[0, 1].forEach(function (cf) { for (var df = 0; df < qe.length - 1; df++) twLongo(Se, cf, df, df + 1, Re.y, { nivel: Re.j / 2, nivelT: Re.j, torre: true }); });
if (Re.j >= 1) {
qe.forEach(function (cf, df) {
var ef = se[df + "|0"].xz, ff = se[df + "|1"].xz, gf = Nb("transversal", [ef[0], Re.y + ba, ef[1]], [ff[0], Re.y + ba, ff[1]], "T" + (Gb + 1), { nivel: Re.j / 2, nivelT: Re.j, torre: true });
Lb("fixa", [ef[0], Re.y + ba / 2, ef[1]], [gf.id, twNoPoste(df, 0, Re.y)]); Lb("fixa", [ff[0], Re.y + ba / 2, ff[1]], [gf.id, twNoPoste(df, 1, Re.y)]);
});
[[Re.yPiso + _.guarda, "guarda"], [Re.yPiso + _.intermediaria, "intermediaria"]].forEach(function (cf) {
[0, 1].forEach(function (gf) { for (var hf = 0; hf < qe.length - 1; hf++) twLongo(cf[1], gf, hf, hf + 1, cf[0], { nivel: Re.j / 2, nivelT: Re.j, torre: true, patamar: true }); });
var df = se["3|0"].xz, ef = se["3|1"].xz, ff = Nb(cf[1], [df[0], cf[0], df[1]], [ef[0], cf[0], ef[1]], "G" + (Gb + 1), { nivel: Re.j / 2, nivelT: Re.j, torre: true, patamar: true });
Lb("fixa", [df[0], cf[0], df[1]], [ff.id, twNoPoste(3, 0, cf[0])]); Lb("fixa", [ef[0], cf[0], ef[1]], [ff.id, twNoPoste(3, 1, cf[0])]);
});
for (var Te = 0; Te < qe.length - 1; Te++) {
var Ue = se[Te + "|1"].xz, Ve = se[(Te + 1) + "|1"].xz, We = ue[Re.j - 1].y, Xe = Re.y, Ye = (Te + Re.j) % 2 === 0;
var Ze = Ye ? [Ue[0], We, Ue[1]] : [Ve[0], We, Ve[1]], _e = Ye ? [Ve[0], Xe, Ve[1]] : [Ue[0], Xe, Ue[1]], $e = Nb("diagonal", Ze, _e, "D" + (Gb + 1), { nivel: Re.j / 2, nivelT: Re.j, torre: true });
Lb("giratoria", Ze, [$e.id, twNoPoste(Ye ? Te : Te + 1, 1, We)]); Lb("giratoria", _e, [$e.id, twNoPoste(Ye ? Te + 1 : Te, 1, Xe)]);
}
if (Re.j % 2 === 0) {
var af = Re.j / 2, bf = Ea[af].y;
[[ce.pi, 0, 0], [ce.pe, na, 1]].forEach(function (cf) {
var df = se["0|" + cf[2]].xz, ef = nb(cf[0]), ff = Nb("travessa", [cf[0][0], bf, cf[0][1]], [df[0], bf, df[1]], "L" + (Gb + 1), { nivel: af, torre: true, ligacao: true });
Lb("fixa", [cf[0][0], bf, cf[0][1]], [ff.id, Wb(ef.key, bf)]); Lb("fixa", [df[0], bf, df[1]], [ff.id, twNoPoste(0, cf[2], bf)]);
});
}
}
});
rd = { barras: xb.splice(fe), conexoes: yb.splice(ge), pranchas: [], bases: [], calcos: [], acessos: [], largura: f(je), comprimento: f(re), frames: qe.map(f), g0: he, lado: $d ? "inicio" : "fim" };
rd.barras.forEach(function (Re) { Re.torre = true; });
rd.conexoes.forEach(function (Re) { Re.torre = true; });
Object.keys(se).forEach(function (Re, Se) {
var Te = se[Re], Ue = { id: "BT" + (Se + 1), cod: _.base === "rodizio" ? "rodizio" : (_.base === "fixa" ? "baseFixa" : "baseRegulavel"), tipo: _.base, pos: [f(Te.xz[0]), sa, f(Te.xz[1])], y0: sa, h: ra, rosca: qa, poste: Te.key, torre: true };
rd.bases.push(Ue);
if (sa > 0) rd.calcos.push({ id: "CT" + (Se + 1), cod: "calco", pos: [f(Te.xz[0]), sa / 2, f(Te.xz[1])], L: 0.5, larg: o.pecas.pranchaMadeira.largura, esp: sa, u: [f(de[0]), f(de[1])], base: Ue.id, torre: true });
});
var xe = 0;
function tabuaT(Re, Se, Te, Ue) {
for (var Ve = 0; Ve < ie; Ve++) {
var We = ba / 2 + 0.005 + ka / 2 + Ve * ka, Xe = Pw(Se, We), Ye = Pw(Te, We), Ze = ue[Re].yPiso - la / 2;
rd.pranchas.push({ id: "PT" + (++xe), tipo: "madeira", cod: "pranchaMadeira", nivel: Re / 2, nivelT: Re, tipoPatamar: Ue, trecho: be.ti, a: [f(Xe[0]), f(Ze), f(Xe[1])], b: [f(Ye[0]), f(Ze), f(Ye[1])], L: f(Te - Se), larg: ka, esp: la, yTopo: f(ue[Re].yPiso), torre: true });
}
}
for (var ye = 1; ye <= 2 * ua; ye++) { if (ye % 2 === 0) tabuaT(ye, -0.20, 1.30, "chegada"); else tabuaT(ye, pe, pe + 1.50, "intermediario"); }
var ze = [ba / 2 + 0.05 + _d.largura / 2, je - ba / 2 - 0.05 - _d.largura / 2];
for (var Ae = 1; Ae <= ua; Ae++) {
[0, 1].forEach(function (Re) {
var Se = (Ae - 1) * va + Re * ke, Te = Re ? pe : oe, Ue = Re ? oe : pe, Ve = Pw(Te, ze[Re]), We = Pw(Ue, ze[Re]);
rd.acessos.push({ id: "AC" + (2 * Ae - 1 + Re), tipo: "escadaColetiva", cod: "escadaColetiva", nivel: Ae, lance: 2 * Ae - 1 + Re, larg: _d.largura, L: f(j(ne, ke)), nDegraus: le, espelho: f(me), piso: _d.pisoMin, corrimao: "dois lados",
patamarBaixo: f(Se), patamarAlto: f(Se + ke), a: [f(Ve[0]), f(Se), f(Ve[1])], b: [f(We[0]), f(Se + ke), f(We[1])], u: [f((We[0] - Ve[0]) / Math.max(1e-6, ne)), f((We[1] - Ve[1]) / Math.max(1e-6, ne))], torre: true });
});
}
for (var Be = 1; Be <= ua; Be++) if (Aa[Be]) qd.cancelas.push({ nivel: Be, cod: "cancela", local: "chegada da torre ao piso " + g(xa(Be)) + " m" });
qd.torre = { largura: je, comprimento: re, espelho: f(me), degraus: le, patamarCada: f(ke), larguraLance: _d.largura, lancesPorLevante: 2, lado: rd.lado };
qd.regras.push("NR-18 18.12.14 b", "NR-18 18.8.6.1");
qd.notas.push("Largura de 0,60 m por lance (NR-18 18.12.14 b); a regra geral de escada fixa de uso coletivo (18.8.6.1 c) fala em 0,80 m: confirmar com o responsável técnico.");
qd.notas.push("Cancela na chegada ao piso de trabalho: sem item de norma, boa prática (confirmar com o responsável técnico).");
qd.notas.push("Rodapé dos patamares da torre (0,15 m, NR-18 18.9.4.2 c): instalar em obra; a torre não é verificada pelo cálculo (montantes, bases e ligação ao andaime): o responsável técnico confere.");
Sb.push("Torre de escada coletiva: montantes, bases, ancoragem e ligação ao andaime NÃO são verificados pelo cálculo deste sistema; o responsável técnico verifica (NR-18 18.12.14 b).");
}
var Ce = 0; Ra.forEach(function (Re) { if (Re.lineEg.length > 1) Ce += Re.lineEg[Re.lineEg.length - 1].s - Re.lineEg[0].s; });
var De = za[0], Ee = (Ga - xa(De)) + 2.0, Fe = { area: _.tela ? e(Ce * Ee) : 0, perimetro: e(Ce), altura: e(Ee) };
var Ge = { fixa: 0, giratoria: 0, luva: 0, base: 0, rodape: 0, prancha: 0 };
var He = yb.concat(rd ? rd.conexoes : []), Ie = xb.concat(rd ? rd.barras : []);
He.forEach(function (Re) { Ge[Re.tipo] = (Ge[Re.tipo] || 0) + 1; });
var Je = 0, Ke = 0, Le = {};
Ie.forEach(function (Re) { Je += Re.L; });
if (aa.kgm != null) Ke += Je * aa.kgm; else ga("Peso do tubo sem fonte (perfil " + _.tubo + " não está no catálogo de perfis): não somado.");
function Me(Re, Se, Te, Ue) {
var Ve = J(Re, Te, Ue);
if (Ve == null) { if (Se > 0) Le[Re] = 1; return; }
Ke += Ve * Se;
}
Me("bracFixa", Ge.fixa); Me("bracGiratoria", Ge.giratoria); Me("luva", Ge.luva);
Bb.concat(rd ? rd.bases : []).forEach(function (Re) { Me(Re.cod, 1); });
zb.concat(rd ? rd.pranchas : []).forEach(function (Re) { Me(Re.cod, 1, Re.L, Re.cod === "alcapao" ? { a: Re.larg, e: Re.esp } : null); });
Ab.forEach(function (Re) { Me(Re.cod, 1, Re.L, { a: Re.alt, e: Re.esp }); });
Cb.concat(rd ? rd.calcos : []).forEach(function (Re) { Me("calco", 1, Re.L); });
Eb.concat(rd ? rd.acessos : []).forEach(function (Re) { Me(Re.cod, 1, Re.L); });
qd.cancelas.forEach(function () { Me("cancela", 1); }); qd.plataformas.forEach(function () { Me("plataformaDescanso", 1); }); qd.fixacoes.forEach(function () { Me("fixacaoMarinheiro", 1); });
Db.forEach(function () { Me("olhal", 1); });
Object.keys(Le).forEach(function (Re) { ga("Peso de " + o.pecas[Re].nome.toLowerCase() + " sem fonte: não somado."); });
var Ne = 0, Oe = 0; Ra.forEach(function (Re) { Ne += (Re.sE - Re.sS) * na; Oe += (Re.sE - Re.sS); });
var Pe = {
comprimento: e(kb), alturaPiso: _.altura, largura: f(na), nVaos: rb, nLevantes: ua, nPisos: za.length, areaPiso: e(Ne), areaPisoTotal: e(Ne * za.length), areaForrada: e($c),
areaFachada: e(Ce * _.altura), volume: e(Oe * na * _.altura), nMontantes: lb.length + (rd ? rd.bases.length : 0), nTubosMontante: Ie.filter(function (Re) { return Re.papel === "montante"; }).length, metrosTubo: e(Je),
nConexoes: Ge, nConexoesTotal: He.length, pesoTotal: e(Ke), hBase: ra, roscaBase: qa, hCalco: sa, yPeMontante: f(ta), nPranchasLargura: ma, folgaForracao: f(oa),
transversal: { L: ec.L, balancoFace: f(ec.bi), balancoFora: f(ec.bo) }, nTubos: Ie.length, nTubosTorre: rd ? rd.barras.length : 0, nDiagonais: mc, nDiagonaisTransv: nc, nAncoragens: Db.length, nTransversaisPiso: lc,
vaoExternoMax: e(tb), vaoInternoMax: e(ub), balancoPranchaoMax: ja ? e(ic) : null, fechado: La
};
if (!La && Na === 1 && Ra[0].nb === 1 && _.ancoragem === "nenhuma") Pe.relacaoTorre = e(_.altura / Math.min(Ra[0].L, na));
var Qe = ["afastamento", "vaoMax", "levanteMax", "hVarredor", "rodapeEsp", "diagCada", "ancH", "ancV", "roscaBase", "densMadeira"].map(function (Re) { return { chave: Re, valor: Re === "densMadeira" ? ca.densMadeira.padrao : _[Re], fonteId: ca[Re].fonteId, obs: ca[Re].obs }; });
return { ok: true, avisos: da, par: _, niveis: Ea,
estacoes: ob.map(function (Re) { return { id: Re.id, trecho: Re.trecho, k: Re.k, s: e(Re.s), pi: Re.pi ? [f(Re.pi[0]), f(Re.pi[1])] : null, pe: [f(Re.pe[0]), f(Re.pe[1])], outerOnly: Re.outerOnly, cum: e(Re.cum) }; }),
postes: lb.map(function (Re) { return { id: Re.id, key: Re.key, x: Re.x, z: Re.z, inner: Re.inner, outer: Re.outer, cab: Re.cab }; }),
trechos: Ra.map(function (Re) { return { ti: Re.ti, L: e(Re.L), nb: Re.nb, sS: e(Re.sS), sE: e(Re.sE), sOS: Re.sOS == null ? null : e(Re.sOS), sOE: Re.sOE == null ? null : e(Re.sOE), est: Re.est.slice(), u: Re.u, ns: Re.ns,
celulas: (Bc[Re.ti] || []).map(function (Se) { return { s0: e(Se.s0), L: Se.L, balanco: Se.balanco == null ? null : Se.balanco }; }) }; }), vaos: pb,
barras: xb, conexoes: yb, pranchas: zb, rodapes: Ab, bases: Bb, calcos: Cb, ancoragens: Db, acessos: Eb, torre: rd, acessoInfo: qd, acessoEscolhido: { pedido: _.acesso, modo: Ba, motivo: Ca },
tela: Fe, medidas: Pe, violacoes: fa, tubo: { cat: _.tubo, D: ba, Dmm: aa.Dmm, kgm: aa.kgm, kgmBim: aa.kgmBim, rotulo: aa.rotulo }, barrasComerciais: ha, parametrosRT: Qe, yOffCalco: 0, pendencias: Sb, faceAte: Qb };
}
function J(Y, Z, _) {
var $ = o.pecas[Y]; if (!$) return null;
if ($.volumetrico) return Z == null || !_ ? null : e(p.densMadeira.padrao * Z * _.a * _.e);
if ($.pesoPorM != null) return Z == null ? null : e($.pesoPorM * Z);
if ($.pesos) { var aa = $.pesos[(Math.round(d(Z, 0) * 100) / 100).toFixed(2)]; return aa == null ? null : aa; }
return $.pesoKg == null ? null : $.pesoKg;
}
function K(Y) {
var Z = Y && Y.torre ? Y.torre : null;
return { barras: h(Y.barras).concat(Z ? Z.barras : []), conexoes: h(Y.conexoes).concat(Z ? Z.conexoes : []), pranchas: h(Y.pranchas).concat(Z ? Z.pranchas : []), bases: h(Y.bases).concat(Z ? Z.bases : []),
calcos: h(Y.calcos).concat(Z ? Z.calcos : []), acessos: h(Y.acessos).concat(Z ? Z.acessos : []) };
}
var L = ["ITEM", "QNT", "PEÇA", "DIMENSÕES", "COMP. (m)", "ÁREA (m²)", "PESO UNIT", "PESO TOTAL"];
var M = { montante: "Pontalete", travessa: "Longitudinal", varredor: "Longitudinal", guarda: "Longitudinal", intermediaria: "Longitudinal", transversal: "Transversal", diagonal: "Diagonal", diagonalTransv: "Diagonal", ancoragem: "Tubo de Amarração", travaTopo: "Longitudinal", transversalTopo: "Transversal", posteGuarda: "Poste de Guarda-corpo" };
function N(Y) {
if (!Y || !Y.ok) return [];
if (v(Y)) { var Z = u(); return Z ? Z.pecasLocacao(Y) : []; }
var _ = [], $ = Y.tubo || D(o.tubo.cat), aa = Y.par || q;
function ba(ta, ua, va, wa, xa, ya, za) {
var Aa = o.pecas[ta], Ba = ta === "rodapeMadeira" ? { a: aa.rodape, e: aa.rodapeEsp } : (ta === "alcapao" ? { a: 0.60, e: o.pecas.pranchaMadeira.esp } : null), Ca = ta === "tubo" ? ($.kgm != null && xa != null ? e($.kgm * xa) : null) : J(ta, xa, Ba);
if (ta === "abracRodape") Ca = 1.30;
var Da = ta === "tubo" ? "Peso " + g($.kgm, 2) + " kg/m: " + o.FONTES[o.tubo.kgmListaFonteId].rotulo + "; tubo Ø 48,3 mm: " + o.FONTES[o.tubo.fonteId].rotulo : (Aa ? (Aa.fonteId ? Aa.fonteId + " — " + o.FONTES[Aa.fonteId].rotulo : "SEM FONTE de catálogo") : "");
var Ea = { item: _.length + 1, cod: ta, peca: ua, dimensoes: va || "", nomeLocacao: ua + (va ? " " + va : "") + (xa != null && ta !== "tela" ? " — " + g(xa, 2) + " m" : ""),
descricao: ta === "tubo" ? "Tubo de aço do andaime tubo-roll, comprimento comercial (tubo de locação não se corta)." : (Aa ? Aa.descricao : ""), un: ta === "tubo" ? "pç" : (Aa ? Aa.un : "pç"),
qtd: wa, qnt: wa, comp: xa == null ? null : xa, area: ya == null ? null : e(ya * wa), pesoUnit: Ca, pesoTotal: Ca == null ? null : e(Ca * wa), fonte: Da, confirmarRT: ta === "tubo" ? false : !!(Aa && Aa.confirmarRT) };
if (xa != null) Ea.L = xa;
if (za) Object.keys(za).forEach(function (Fa) { Ea[Fa] = za[Fa]; });
_.push(Ea);
}
var ca = {}, da = [], ea = "Ø" + g($.Dmm, 1) + " × " + g(o.tubo.paredeNominalMm, 1) + " mm";
K(Y).barras.forEach(function (ta) { var ua = M[ta.papel] || "Tubo", va = ua + "|" + ta.L.toFixed(2); if (!ca[va]) { ca[va] = { nm: ua, L: ta.L, q: 0 }; da.push(va); } ca[va].q++; });
var fa = ["Pontalete", "Longitudinal", "Poste de Guarda-corpo", "Transversal", "Diagonal", "Tubo de Amarração", "Tubo"];
da.sort(function (ta, ua) { var va = ca[ta], wa = ca[ua], xa = fa.indexOf(va.nm) - fa.indexOf(wa.nm); return xa !== 0 ? xa : wa.L - va.L; });
da.forEach(function (ta) { var ua = ca[ta]; ba("tubo", ua.nm, ea, ua.q, ua.L, Math.PI * $.D * ua.L, { papelTubo: ua.nm }); });
var ga = Y.medidas.nConexoes;
if (ga.fixa) ba("bracFixa", o.pecas.bracFixa.peca, "", ga.fixa, null);
if (ga.giratoria) ba("bracGiratoria", o.pecas.bracGiratoria.peca, "", ga.giratoria, null);
if (ga.luva) ba("luva", o.pecas.luva.peca, "", ga.luva, null);
var ha = {}; K(Y).bases.forEach(function (ta) { ha[ta.cod] = (ha[ta.cod] || 0) + 1; });
Object.keys(ha).forEach(function (ta) { ba(ta, o.pecas[ta].peca, "", ha[ta], null); });
var ia = K(Y).calcos.length; if (ia) ba("calco", o.pecas.calco.peca, "0,30 × 0,038 × 0,50 m", ia, 0.5);
function ja(ta, ua, va, wa, xa, ya) {
var za = {}; ta.forEach(function (Aa) { if (va && !va(Aa)) return; var Ba = Aa.L.toFixed(2); za[Ba] = (za[Ba] || 0) + 1; });
Object.keys(za).sort(function (Aa, Ba) { return Number(Ba) - Number(Aa); }).forEach(function (Aa) { ba(ua, wa, xa(Number(Aa)), za[Aa], Number(Aa), ya(Number(Aa))); });
}
var ka = o.pecas.pranchaMadeira;
ja(K(Y).pranchas, "pranchaMadeira", function (ta) { return ta.tipo === "madeira"; }, ka.peca, function () { return "C × " + g(ka.largura, 2) + " × " + g(ka.esp, 3) + " m"; }, function (ta) { return ta * ka.largura; });
ja(K(Y).pranchas, "pisoMetalico", function (ta) { return ta.tipo === "metalico"; }, "Piso Metálico com gancho", function () { return "C × 0,37 m"; }, function (ta) { return ta * 0.37; });
ja(Y.pranchas, "alcapao", function (ta) { return ta.tipo === "alcapao"; }, o.pecas.alcapao.peca, function () { return "C × 0,60 m"; }, function (ta) { return ta * 0.60; });
ja(Y.rodapes, "rodapeMadeira", null, o.pecas.rodapeMadeira.peca, function () { return "C × " + g(aa.rodape, 2) + " × " + g(aa.rodapeEsp, 3) + " m"; }, function (ta) { return ta * aa.rodape; });
var la = ga.rodape; if (la) ba("abracRodape", "Abraçadeira de Rodapé", "", la, null, null, { descricao: "Prende a tábua do rodapé ao montante (2 por tábua por montante cruzado).", un: "pç", fonte: "Peso 1,30 kg: " + o.FONTES.R1.rotulo, confirmarRT: true });
var ma = ga.prancha; if (ma) ba("presilhaPrancha", "Presilha de Pranchão", "", ma, null, null, { descricao: "Trava o pranchão contra deslocamento e desencaixe (NR-18 18.12.5 e 18.12.7; NBR 6494 3.1.8): 2 por pranchão.", un: "pç", fonte: "SEM FONTE de catálogo (presilha de prancha)", confirmarRT: true });
var na = Y.acessos.filter(function (ta) { return ta.tipo === "escada"; });
if (na.length) { var oa = {}; na.forEach(function (ta) { var ua = ta.L.toFixed(2); oa[ua] = (oa[ua] || 0) + 1; }); Object.keys(oa).sort(function (ta, ua) { return Number(ua) - Number(ta); }).forEach(function (ta) { ba("escadaMao", o.pecas.escadaMao.peca, "0,40 m", oa[ta], Number(ta)); }); }
var pa = Y.acessos.filter(function (ta) { return ta.tipo === "marinheiro"; });
if (pa.length) { var qa = {}; pa.forEach(function (ta) { var ua = ta.L.toFixed(2); qa[ua] = (qa[ua] || 0) + 1; }); Object.keys(qa).sort(function (ta, ua) { return Number(ua) - Number(ta); }).forEach(function (ta) { ba("escadaMarinheiro", o.pecas.escadaMarinheiro.peca, "marinheiro 0,40 m (módulo)", qa[ta], Number(ta)); }); }
var ra = Y.acessoInfo || {}, sa = Y.torre ? Y.torre.acessos : [];
if (sa.length) ba("escadaColetiva", o.pecas.escadaColetiva.peca, "0,60 m, espelho " + g(sa[0].espelho, 2) + " m", sa.length, sa[0].L);
if (h(ra.plataformas).length) ba("plataformaDescanso", o.pecas.plataformaDescanso.peca, "0,60 × 0,60 m", ra.plataformas.length, null);
if (h(ra.fixacoes).length) ba("fixacaoMarinheiro", o.pecas.fixacaoMarinheiro.peca, "", ra.fixacoes.length, null);
if (h(ra.cancelas).length) ba("cancela", o.pecas.cancela.peca, "", ra.cancelas.length, null);
ia = Y.ancoragens.length; if (ia) ba("olhal", "Olhal / chumbador de ancoragem", "", ia, null);
if (Y.tela && Y.tela.area > 0) ba("tela", "Tela de proteção", "(m²)", Y.tela.area, null, null, { area: Y.tela.area });
return _;
}
function O(Y) {
if (v(Y)) { var Z = u(); if (Z) return Z.tabelaLocacao(Y); }
var _ = N(Y), $ = 0, aa = 0, ba = 0;
var ca = _.map(function (da) {
if (da.pesoTotal != null) $ += da.pesoTotal; if (da.area != null) aa += da.area; ba += da.cod === "tela" ? 0 : da.qtd;
var ea = {}; ea["ITEM"] = da.item; ea["QNT"] = da.qtd; ea["PEÇA"] = da.peca; ea["DIMENSÕES"] = da.dimensoes; ea["COMP. (m)"] = da.comp; ea["ÁREA (m²)"] = da.area; ea["PESO UNIT"] = da.pesoUnit; ea["PESO TOTAL"] = da.pesoTotal; return ea;
});
return { colunas: L.slice(), linhas: ca, total: { qtd: ba, area: e(aa), pesoTotal: e($) }, avisoPeso: _.some(function (da) { return da.pesoTotal == null; }) ? "Linhas sem peso de fonte não entram no total." : "" };
}
var P = { montante: "Montante do andaime", travessa: "Travessa do andaime", varredor: "Varredor do andaime", transversal: "Transversal do andaime", diagonal: "Diagonal do andaime",
diagonalTransv: "Diagonal transversal do andaime", guarda: "Guarda-corpo do andaime (travessão)", intermediaria: "Guarda-corpo do andaime (intermediário)", ancoragem: "Tubo de ancoragem do andaime",
travaTopo: "Longitudinal de topo do andaime", transversalTopo: "Transversal de topo do andaime", posteGuarda: "Poste de guarda-corpo do andaime" };
function Q() { var Y = b("FamiliasAndaime", "./familiasandaime.js"); return Y && Y.cota ? Y : null; }
var R = 6000;
function S(Y, Z, _, $, aa) {
if (v(Y)) { var ba = u(); return ba ? ba.gerar(Y, Z, _, $, aa) : { erro: t }; }
var ca = I(Y);
if (!ca.ok) return { erro: ca.erro };
var da = b("BimArq", "./bimarq.js"), ea = Z.F, fa = ca.yOffCalco, ga = Z.pecas.length, ha = function (Ka) { return ea.W([Ka[0], Ka[1] + fa, Ka[2]]); };
var ia = Q(), ja = 0, ka = K(ca);
function la(Ka, La, Ma, Na, Oa, Pa, Qa, Ra) {
var Sa = {}; Object.keys(Oa || {}).forEach(function (Ta) { Sa[Ta] = Oa[Ta]; });
Sa.andaime = { peca: Pa, cod: Qa }; if (Ra > 0) Sa.Massa_kg = Ra;
Z.ops.push({ op: "familia", id: String(_()), famId: Ka, tipoId: La, x: f(Ma[0]), y: f(Ma[1]), z: f(Ma[2]), rotY: f(Na), inst: Sa }); ja++;
}
var ma = ia ? R : 1500;
var na = Y.conexoes3d && ca.conexoes.length <= ma;
var oa = !!(ia && na);
var pa = { off: {}, con: {} };
function qa(Ka, La) { return [Ka[0] - La[0], Ka[1] - La[1], Ka[2] - La[2]]; }
function ra(Ka, La) { return [Ka[0] + La[0], Ka[1] + La[1], Ka[2] + La[2]]; }
function sa(Ka, La) { return [Ka[0] * La, Ka[1] * La, Ka[2] * La]; }
function ta(Ka, La) { return Ka[0] * La[0] + Ka[1] * La[1] + Ka[2] * La[2]; }
function ua(Ka, La) { return [Ka[1] * La[2] - Ka[2] * La[1], Ka[2] * La[0] - Ka[0] * La[2], Ka[0] * La[1] - Ka[1] * La[0]]; }
function va(Ka) { var La = Math.sqrt(ta(Ka, Ka)); return La > 1e-9 ? [Ka[0] / La, Ka[1] / La, Ka[2] / La] : null; }
function wa(Ka) { return va(qa(Ka.b, Ka.a)); }
function xa(Ka) { var La = pa.off[Ka.id]; return { p: La ? ra(Ka.a, La.v) : Ka.a, d: wa(Ka) }; }
function ya(Ka, La) {
var Ma = qa(Ka.p, La.p), Na = ta(Ka.d, La.d), Oa = ta(Ka.d, Ma), Pa = ta(La.d, Ma), Qa = 1 - Na * Na;
if (Qa < 1e-9) return null;
var Ra = (Na * Pa - Oa) / Qa, Sa = (Pa - Na * Oa) / Qa;
return { a: ra(Ka.p, sa(Ka.d, Ra)), b: ra(La.p, sa(La.d, Sa)) };
}
function za(Ka) { return (Ka === "giratoria" ? ia.cota("ra-andaime-abracadeira-giratoria", "distanciaEixosTubos_forjada") : ia.cota("ra-andaime-abracadeira-fixa", "distanciaEixosTubos")) * 0.001; }
if (oa) (function () {
var Ka = {}, La = 0, Ma = 0, Na = 0;
ca.barras.forEach(function (Qa) { Ka[Qa.id] = Qa; var Ra = Math.abs(wa(Qa)[1]) > 0.999; pa.off[Qa.id] = { v: [0, 0, 0], fxz: Ra, fy: Ra }; if (Qa.papel === "montante") { La += Qa.a[0]; Ma += Qa.a[2]; Na++; } });
if (Na) { La /= Na; Ma /= Na; }
var Oa = ca.conexoes.filter(function (Qa) { return (Qa.tipo === "fixa" || Qa.tipo === "giratoria") && Qa.barras && Ka[Qa.barras[0]] && Ka[Qa.barras[1]]; });
Oa.forEach(function (Qa) {
var Ra = Ka[Qa.barras[0]], Sa = Ka[Qa.barras[1]], Ta = wa(Ra), Ua = wa(Sa), Va = Math.abs(Ta[1]) > 0.999, Wa = Math.abs(Ua[1]) > 0.999;
if (Va === Wa) return;
var Xa = Va ? Ra : Sa, Ya = Va ? Sa : Ra, Za = pa.off[Ya.id];
if (Za.fxz) return;
var _a = ua(wa(Xa), wa(Ya)); _a = va([_a[0], 0, _a[2]]); if (!_a) return;
if ((Qa.pos[0] - La) * _a[0] + (Qa.pos[2] - Ma) * _a[2] < -1e-6) _a = sa(_a, -1);
var $a = ya(xa(Xa), xa(Ya)), ab = $a ? qa($a.b, $a.a) : [0, 0, 0], bb = qa(sa(_a, za(Qa.tipo)), ab);
bb[1] = 0; Za.v = ra(Za.v, bb); Za.fxz = true;
if (Math.abs(wa(Ya)[1]) > 0.05) Za.fy = true;
});
Oa.forEach(function (Qa) {
var Ra = Ka[Qa.barras[0]], Sa = Ka[Qa.barras[1]], Ta = Math.abs(wa(Ra)[1]) > 0.999, Ua = Math.abs(wa(Sa)[1]) > 0.999;
if (Ta === Ua) return;
var Va = pa.off[(Ta ? Sa : Ra).id], Wa = va([Va.v[0], 0, Va.v[2]]); if (Wa) pa.con[Qa.id] = { n: Wa };
});
for (var Pa = 0; Pa < 4; Pa++) Oa.forEach(function (Qa) {
var Ra = Ka[Qa.barras[0]], Sa = Ka[Qa.barras[1]];
if (Math.abs(wa(Ra)[1]) > 0.5 || Math.abs(wa(Sa)[1]) > 0.5) return;
var Ta = ya(xa(Ra), xa(Sa)); if (!Ta) return;
var Ua = Ta.b[1] > Ta.a[1], Va = Ua ? Sa : Ra, Wa = Ua ? Ra : Sa, Xa = za(Qa.tipo) - Math.abs(Ta.a[1] - Ta.b[1]);
pa.con[Qa.id] = { swap: Ua };
if (Math.abs(Xa) < 1e-7) return;
if (!pa.off[Wa.id].fy) { pa.off[Wa.id].v[1] -= Xa; pa.off[Wa.id].fy = true; }
else if (!pa.off[Va.id].fy) { pa.off[Va.id].v[1] += Xa; pa.off[Va.id].fy = true; }
});
})();
function Aa(Ka, La, Ma) {
var Na = Ma[Ka.barras[0]], Oa = Ma[Ka.barras[1]], Pa = Ka.pos, Qa = Ka.tipo;
function Ra(rb) { var sb = [rb.b[0] - rb.a[0], rb.b[1] - rb.a[1], rb.b[2] - rb.a[2]], tb = Math.sqrt(sb[0] * sb[0] + sb[1] * sb[1] + sb[2] * sb[2]) || 1; return [sb[0] / tb, sb[1] / tb, sb[2] / tb]; }
var Sa = ea.W([Pa[0], Pa[1] + fa, Pa[2]]);
if (Qa === "luva") {
var Ta = Na ? ea.D(Ra(Na)) : [0, 1, 0], Ua = Math.abs(Ta[1]) > 0.7;
if (oa && Na && pa.off[Na.id]) { var Va = ra(Pa, pa.off[Na.id].v); Sa = ea.W([Va[0], Va[1] + fa, Va[2]]); }
la("ra-andaime-luva", "padrao", Sa, Ua ? 0 : Math.atan2(-Ta[2], Ta[0]), { Eixo: Ua ? "y" : "x" }, "luva", La, J(La) || 0); return;
}
var Wa = Qa === "giratoria" ? "ra-andaime-abracadeira-giratoria" : "ra-andaime-abracadeira-fixa", Xa = Qa === "giratoria" ? "a90" : "padrao";
if (!Na || !Oa) { la(Wa, Xa, Sa, 0, {}, Qa, La, J(La) || 0); return; }
var Ya = oa ? pa.con[Ka.id] : null;
if (Ya && Ya.swap) { var Za = Na; Na = Oa; Oa = Za; }
if (oa) { var _a = ya(xa(Na), xa(Oa)); if (_a) { var $a = sa(ra(_a.a, _a.b), 0.5); Sa = ea.W([$a[0], $a[1] + fa, $a[2]]); } }
var ab = ea.D(Ra(Na)), bb = ea.D(Ra(Oa)), cb = Math.abs(ab[1]) > 0.999, db = Math.abs(bb[1]) > 0.999;
if (!cb && db) { var eb = ab; ab = bb; bb = eb; cb = true; db = false; }
var fb = {}, gb = 0;
var hb = ab[1] * bb[2] - ab[2] * bb[1], ib = ab[2] * bb[0] - ab[0] * bb[2], jb = ab[0] * bb[1] - ab[1] * bb[0], kb = Math.sqrt(hb * hb + ib * ib + jb * jb);
if (cb) {
if (Ya && Ya.n) { var lb = ea.D([Ya.n[0], 0, Ya.n[2]]); hb = lb[0]; jb = lb[2]; kb = 1; }
if (kb > 1e-6) { hb /= kb; jb /= kb; if (hb * hb + jb * jb > 1e-9) gb = Math.atan2(hb, jb); }
if (Qa === "giratoria" && kb > 1e-6) {
var mb = [Math.cos(gb), 0, -Math.sin(gb)], nb = bb[1] >= 0 ? bb : [-bb[0], -bb[1], -bb[2]];
var ob = Math.atan2(nb[0] * mb[0] + nb[2] * mb[2], nb[1]) * 180 / Math.PI; fb.Angulo = f(ob < 0 ? ob + 360 : ob);
}
} else {
fb.Montagem = "horizontal"; gb = Math.atan2(ab[0], ab[2]);
if (Qa === "giratoria") { var pb = ab[0] * bb[2] - ab[2] * bb[0], qb = ab[2] * bb[2] + ab[0] * bb[0]; fb.Angulo = f(Math.atan2(Math.abs(pb), qb) * 180 / Math.PI); }
}
la(Wa, Xa, Sa, gb, fb, Qa, La, J(La) || 0);
}
ca.avisos.forEach(function (Ka) { Z.avisos.push(Ka); });
var Ba = { tubos: 0, conexoes: 0, pranchas: 0, rodapes: 0, bases: 0, calcos: 0, acessos: 0 };
function Ca(Ka, La, Ma) { if (Ka) { Ka.andaime = { peca: La, cod: Ma }; } return Ka; }
ka.barras.forEach(function (Ka) {
var La = pa.off[Ka.id] ? pa.off[Ka.id].v : [0, 0, 0];
var Ma = Z.barra([Ka.a[0] + La[0], Ka.a[1] + fa + La[1], Ka.a[2] + La[2]], [Ka.b[0] + La[0], Ka.b[1] + fa + La[1], Ka.b[2] + La[2]], { cat: Y.tubo, just: "centro", papel: P[Ka.papel] || "Tubo do andaime", nome: (P[Ka.papel] || "Tubo do andaime") + " " + Ka.id + " — " + g(Ka.L, 2) + " m", ifc: "IFCMEMBER", aco: Y.aco }, "tubos");
Ca(Ma, Ka.papel, Ka.cod);
});
function Da(Ka, La, Ma, Na, Oa, Pa, Qa, Ra) {
var Sa = Oa === "calco" ? "madeira eucalipto" : "madeira pinus";
if (!da || !da.vigaPerfil) { Z.avisos.push("Prancha de madeira: o modelador (js/bimarq.js) não carregou."); return null; }
var Ta = ea.W([Ka.a[0], fa, Ka.a[2]]), Ua = ea.W([Ka.b[0], fa, Ka.b[2]]), Va = ea.W([0, Na + fa, 0])[1];
var Wa = da.vigaPerfil([Ta[0], Ta[2]], [Ua[0], Ua[2]], { perfil: { forma: "ret", b: La, h: Ma }, material: "madeira", topo: Va });
if (!Wa) { Z.avisos.push(Qa + ": não foi possível criar a peça de madeira."); return null; }
Wa.nome = Qa; Wa.massa = Ra == null ? 0 : Ra; Wa.madeiraMat = Sa;
Z.nova(Wa, Qa, Oa === "prancha" ? "pranchas" : "rodapes");
Z.linhas.push({ a: [Ta[0], Va, Ta[2]], b: [Ua[0], Va, Ua[2]], p: "Piso" });
return Ca(Wa, Oa, Pa);
}
ka.pranchas.forEach(function (Ka) {
if (Ka.tipo === "madeira") Da(Ka, Ka.larg, Ka.esp, Ka.yTopo, "prancha", Ka.cod, "Prancha de madeira do andaime " + Ka.id + " — " + g(Ka.L, 2) + " m", J(Ka.cod, Ka.L));
else if (Ka.tipo === "alcapao") Da(Ka, Ka.larg, Ka.esp, Ka.yTopo, "alcapao", Ka.cod, "Alçapão do andaime " + Ka.id, J("alcapao", Ka.L, { a: Ka.larg, e: Ka.esp }));
else {
var La = [Ka.b[0] - Ka.a[0], Ka.b[2] - Ka.a[2]], Ma = Math.hypot(La[0], La[1]) || 1; La = [La[0] / Ma, La[1] / Ma];
var Na = Z.chapa({ origem: [Ka.a[0] + La[1] * Ka.larg / 2, Ka.yTopo + fa, Ka.a[2] - La[0] * Ka.larg / 2], ex: [La[0], 0, La[1]], ey: [-La[1], 0, La[0]], t: Ka.esp, ret: { L: Ka.L, B: Ka.larg }, papel: "Piso metálico do andaime", aco: Y.aco, nome: "Piso metálico do andaime " + Ka.id }, "pranchas");
if (Na) { Ca(Na, "pisoMetalico", Ka.cod); Na.massa = J(Ka.cod, Ka.L) || 0; }
}
});
ca.rodapes.forEach(function (Ka) { Da(Ka, Ka.esp, Ka.alt, Ka.yTopo, "rodape", Ka.cod, "Rodapé do andaime " + Ka.id + " — " + g(Ka.L, 2) + " m", J("rodapeMadeira", Ka.L, { a: Ka.alt, e: Ka.esp })); });
ka.bases.forEach(function (Ka) {
if (ia) {
var La = ea.W([Ka.pos[0], 0, Ka.pos[2]]), Ma = Math.max(0, Ka.h - ia.cota("ra-andaime-base-regulavel", "placaEspessura") * 0.001 - ia.cota("ra-andaime-base-regulavel", "porcaBorboletaAltura") * 0.001);
var Na = Ka.cod === "rodizio" ? "ra-andaime-rodizio" : (Ka.cod === "baseFixa" ? "ra-andaime-base-fixa" : "ra-andaime-base-regulavel");
la(Na, "padrao", [La[0], Ka.y0 + fa, La[2]], ea.th, Ka.cod === "baseRegulavel" ? { Altura_rosca: f(Ma), Altura_total: f(Ka.h + 0.15) } : {}, "base", Ka.cod, J(Ka.cod) || 0);
return;
}
var Oa = Z.chapa({ origem: [Ka.pos[0] - 0.06, Ka.y0 + Ka.h + fa, Ka.pos[2] - 0.06], ex: [1, 0, 0], ey: [0, 0, 1], t: Ka.h, ret: { L: 0.12, B: 0.12 }, papel: "Base do andaime", aco: Y.aco, nome: "Base do andaime " + Ka.id, ifc: "IFCMECHANICALFASTENER" }, "bases");
if (Oa) { Ca(Oa, "base", Ka.cod); Oa.massa = J(Ka.cod) || 0; }
});
ka.calcos.forEach(function (Ka) {
Da({ a: [Ka.pos[0] - Ka.u[0] * Ka.L / 2, 0, Ka.pos[2] - Ka.u[1] * Ka.L / 2], b: [Ka.pos[0] + Ka.u[0] * Ka.L / 2, 0, Ka.pos[2] + Ka.u[1] * Ka.L / 2] }, Ka.larg, Ka.esp, Ka.esp, "calco", Ka.cod, "Calço do andaime " + Ka.id, J("calco", Ka.L));
});
function Ea(Ka) {
var La = Ka.u, Ma = [-La[1], La[0]], Na = Ka.larg / 2, Oa = Math.max(2, Ka.nDegraus || 5), Pa = (Ka.b[1] - Ka.a[1]) / Oa, Qa = "Lance de escada coletiva " + Ka.id;
[-1, 1].forEach(function (Za) {
var _a = [Ka.a[0] + Ma[0] * Na * Za, Ka.a[1] + fa, Ka.a[2] + Ma[1] * Na * Za], $a = [Ka.b[0] + Ma[0] * Na * Za, Ka.b[1] + fa, Ka.b[2] + Ma[1] * Na * Za];
Ca(Z.barra(_a, $a, { cat: Y.tubo, just: "centro", papel: "Banzo da escada coletiva", nome: Qa + " (banzo)", ifc: "IFCSTAIRFLIGHT", aco: Y.aco }, "acessos"), "escadaColetiva", Ka.cod);
var ab = [_a[0] + Ma[0] * 0.04 * Za, _a[1] + 0.90, _a[2] + Ma[1] * 0.04 * Za], bb = [$a[0] + Ma[0] * 0.04 * Za, $a[1] + 0.90, $a[2] + Ma[1] * 0.04 * Za];
Ca(Z.barra(ab, bb, { cat: Y.tubo, just: "centro", papel: "Corrimão da escada coletiva", nome: Qa + " (corrimão)", ifc: "IFCRAILING", aco: Y.aco }, "acessos"), "escadaColetiva", Ka.cod);
});
var Ra = Fa(Ka.b[0] - Ka.a[0], Ka.b[2] - Ka.a[2]);
for (var Sa = 0; Sa < Oa; Sa++) {
var Ta = Oa > 1 ? Sa / (Oa - 1) : 0, Ua = Ka.a[0] + (Ka.b[0] - Ka.a[0]) * Ta, Va = Ka.a[2] + (Ka.b[2] - Ka.a[2]) * Ta, Wa = Ka.a[1] + (Sa + 1) * Pa + fa, Xa = 0.25;
var Ya = Z.chapa({ origem: [Ua - La[0] * Xa / 2 - Ma[0] * Na, Wa, Va - La[1] * Xa / 2 - Ma[1] * Na], ex: [La[0], 0, La[1]], ey: [Ma[0], 0, Ma[1]], t: 0.03, ret: { L: Xa, B: Ka.larg }, papel: "Degrau da escada coletiva", aco: Y.aco, nome: Qa + " (degrau " + (Sa + 1) + ")", ifc: "IFCSTAIRFLIGHT" }, "acessos");
if (Ya) { Ca(Ya, "escadaColetiva", Ka.cod); Ya.massa = 0; }
}
return Ra;
}
function Fa(Ka, La) { return Math.sqrt(Ka * Ka + La * La); }
ka.acessos.forEach(function (Ka) {
if (Ka.tipo === "escadaColetiva") { Ea(Ka); return; }
if (ia) {
var La = ea.W([Ka.a[0], 0, Ka.a[2]]), Ma = { Altura: Ka.L }, Na;
if (Ka.tipo === "escada") {
var Oa = ea.D([Ka.u[0], 0, Ka.u[1]]); Na = Math.atan2(Oa[0], Oa[2]); Ma.Inclinacao_rad = f((90 - (Ka.angulo || 75)) * Math.PI / 180);
} else { var Pa = ea.D([-Ka.u[1], 0, Ka.u[0]]); Na = Math.atan2(-Pa[2], Pa[0]); }
la(Ka.tipo === "escada" ? "ra-andaime-escada" : "ra-andaime-marinheiro", "padrao", [La[0], Ka.a[1] + fa, La[2]], Na, Ma, Ka.tipo, Ka.cod, 0);
return;
}
var Qa = Ka.u, Ra = [-Qa[1], 0, Qa[0]], Sa = [Ka.a[0] - Ra[0] * Ka.larg / 2, Ka.a[1] + fa, Ka.a[2] - Ra[2] * Ka.larg / 2];
var Ta = Z.chapa({ origem: Sa, ex: Ra, ey: [0, 1, 0], t: 0.03, ret: { L: Ka.larg, B: Ka.L }, papel: Ka.tipo === "escada" ? "Escada de acesso do andaime" : "Escada marinheiro do andaime", aco: Y.aco, nome: (Ka.tipo === "escada" ? "Escada de acesso do andaime " : "Escada marinheiro do andaime ") + Ka.id, ifc: "IFCSTAIR" }, "acessos");
if (Ta) { Ca(Ta, Ka.tipo, Ka.cod); Ta.massa = 0; }
});
h(ca.acessoInfo && ca.acessoInfo.plataformas).forEach(function (Ka, La) {
Da({ a: [Ka.centro[0] - 0.30, 0, Ka.centro[1]], b: [Ka.centro[0] + 0.30, 0, Ka.centro[1]] }, 0.60, 0.038, Ka.y, "prancha", "plataformaDescanso", "Plataforma de descanso " + (La + 1) + " do marinheiro", 0);
});
if (Y.conexoes3d && !na) Z.avisos.push("Mais de " + g(ma, 0).replace(/(\d)(?=(\d{3})+$)/, "$1 ") + " conexões (" + ca.conexoes.length + "): não desenhei as braçadeiras no 3D — continuam na lista de locação.");
var Ga = {}; ka.barras.forEach(function (Ka) { Ga[Ka.id] = Ka; });
if (na) ka.conexoes.forEach(function (Ka) {
if (Ka.tipo === "base" || Ka.tipo === "prancha" || Ka.tipo === "rodape") return;
var La = Ka.tipo === "luva" ? "luva" : (Ka.tipo === "giratoria" ? "bracGiratoria" : "bracFixa"), Ma = Ka.pos;
if (ia) { Aa(Ka, La, Ga); return; }
var Na = Z.chapa({ origem: [Ma[0] - 0.045, Ma[1] + fa - 0.045, Ma[2] - 0.03], ex: [1, 0, 0], ey: [0, 1, 0], t: 0.06, ret: { L: 0.09, B: 0.09 }, papel: Ka.tipo === "luva" ? "Luva de emenda do andaime" : "Braçadeira do andaime", aco: Y.aco, nome: "Braçadeira " + Ka.id, ifc: "IFCMECHANICALFASTENER" }, "conexoes");
if (Na) { Ca(Na, Ka.tipo, La); Na.massa = J(La) || 0; }
});
for (var Ha = ga; Ha < Z.pecas.length; Ha++) if (!Z.pecas[Ha].andaime) Z.pecas[Ha].andaime = { peca: "andaime", cod: "" };
var Ia = ca.medidas, Ja = Z.cont;
return { resumo: "Andaime tubo-roll: " + Ia.nVaos + (Ia.nVaos === 1 ? " vão" : " vãos") + " × " + Ia.nLevantes + (Ia.nLevantes === 1 ? " levante" : " levantes") + ", piso a " + g(Ia.alturaPiso) + " m — " + Ia.nTubos + " tubos, " + Ia.nConexoesTotal + " conexões",
medidas: { andaime: Ia, locacao: N(ca) } };
}
var T = { titulo: "Andaime tubo-roll", oQueE: "Andaime de tubo e braçadeira montado de uma vez: montantes emendados em barras comerciais, travessas, transversais, diagonais, bases, pisos, guarda-corpo NR-18, rodapé, escada e ancoragens — com a lista do que pedir de locação.", ondeUsa: "Fachada, tanque, equipamento, reforma, qualquer trabalho acima de 2 m (NR-35).", dica: "Clique os pontos da FACE a trabalhar e Enter; o andaime fica do lado escolhido. Em volta de equipamento use o contorno fechado. Os valores sem norma brasileira ficam editáveis para o responsável técnico confirmar." };
function U(Y) {
var Z = Y.ln(40, 160, 280, 160, Y.AUX, 1);
[60, 160, 260].forEach(function (_) { Z += Y.mem(_, 160, _, 40, false, 4); });
[150, 100, 50].forEach(function (_) { Z += Y.ln(60, _, 260, _, Y.ACOL, 3); });
Z += Y.ln(60, 150, 160, 100, Y.DSTL, 2) + Y.ln(160, 100, 260, 50, Y.DSTL, 2) + '<rect x="58" y="46" width="204" height="5" fill="' + Y.DST + '" stroke="' + Y.DSTL + '"/>';
return Z + Y.tx(160, 185, "montantes · travessas · pisos · diagonais", "middle");
}
var V = false;
function W() {
var Y = c(); if (!Y || !Y.registrarTipo) return false;
Y.registrarTipo("andaime", {
rotulo: "Andaime tubo-roll", modo: "polilinha", modos: ["polilinha", "contorno"], cliques: 2, PADRAO: q, nums: r, bools: s, perfis: ["tubo"],
validar: function (Z) { return F(Z); },
gerar: S, dica: T, desenho: U
});
V = true; return true;
}
W();
var X = {
PADRAO: q, NUMS: r, BOOLS: s, CATALOGO: o, PARAMETROS_RT: p,
padrao: w, normalizar: y, validar: F, montar: I, pecasLocacao: N, todos: K, tabelaLocacao: O, COLUNAS_LOCACAO: L, lerCaminho: z, lerLista: A, pesoDaPeca: J, tuboInfo: D,
registrado: function () { return V; }, registrar: W,
_geo: { lerCaminho: z, lerLista: A, caminhoDe: B, areaAssinada: C, pisosDe: E, tuboInfo: D }
};
a.Andaime = X;
if (typeof module !== "undefined" && module.exports) module.exports = X;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
