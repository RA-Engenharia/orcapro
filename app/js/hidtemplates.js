/*RA:c789bbf18826e61b30211dbf89fd823d:8b1e4086791194182a408f3493fdd8e3*/
(function (a) {
"use strict";
function b(Z, _) {
if (a[Z]) return a[Z];
if (typeof require === "function") { try { return require("./" + _); } catch ($) { return null; } }
return null;
}
function c() { return b("HidFamilias", "hidfamilias.js"); }
function d() { return b("ClimFamilias", "climfamilias.js"); }
function e() { return b("HidTanques", "hidtanques.js"); }
function f() { return b("BimInst", "biminst.js"); }
function g() { return b("OpFormato", "opformato.js"); }
function h() { return b("TemplatesRA", "templatesra.js"); }
function i(Z) { return Z == null ? "" : String(Z); }
function j(Z) { return Array.isArray(Z) ? Z : []; }
function k(Z) { return Z == null ? Z : JSON.parse(JSON.stringify(Z)); }
function l(Z, _) { return j(Z).indexOf(_) >= 0; }
var m = ["agua_fria", "agua_quente", "esgoto", "ventilacao", "pluvial", "incendio", "industrial", "frigorigeno", "dreno"];
var n = { pvc_soldavel: "Plástico", pvc_esgoto: "Plástico", pvc_serie_r: "Plástico", pvc_esgoto_enterrado: "Plástico", ppr: "Plástico", cpvc: "Plástico", pead: "Plástico",
cobre: "Metal", cobre_frigorigeno: "Metal", aco_galvanizado: "Metal", aco_preto: "Metal", aco_carbono: "Metal", inox: "Metal" };
var o = { agua_fria: "HID-AF-TUBO", agua_quente: "HID-AQ-TUBO", esgoto: "HID-ES-TUBO", ventilacao: "HID-VE-TUBO", pluvial: "HID-AP-TUBO",
incendio: "HID-IN-TUBO", industrial: "HID-IND-TUBO" };
var p = { agua_fria: 0.35, agua_quente: 0.35, esgoto: 0.5, ventilacao: 0.25, pluvial: 0.35 };
var q = { agua_fria: "ÁGUA FRIA", agua_quente: "ÁGUA QUENTE", esgoto: "ESGOTO E VENTILAÇÃO", pluvial: "ÁGUAS PLUVIAIS", incendio: "INCÊNDIO", industrial: "FLUIDO INDUSTRIAL" };
var r = [
"DN em mm; comprimentos em cm; alturas e níveis em m, do piso acabado.",
"O isométrico não tem escala: vale a cota.",
"DN, vazões e declividades são os do dimensionamento; conferir antes de executar.",
"Conferir cotas e compatibilização com arquitetura, estrutura e elétrico antes de furar ou cortar elemento estrutural.",
"Declividade do esgoto indicada em cada trecho; nunca executar com menor.",
"Detalhes típicos esquemáticos; dimensão do fabricante escolhido."
];
var s = {
banhoRes: ["hid-bacia-caixa-acoplada", "hid-lavatorio-coluna", "hid-cuba-apoio", "hid-chuveiro", "hid-ducha-higienica", "hid-torneira", "hid-misturador"],
banhoCom: ["hid-bacia-convencional", "hid-valvula-descarga", "hid-lavatorio-suspenso", "hid-cuba-apoio", "hid-torneira", "hid-misturador"],
banhoColet: ["hid-bacia-convencional", "hid-valvula-descarga", "hid-caixa-descarga-embutida", "hid-lavatorio-suspenso", "hid-mictorio", "hid-torneira", "hid-chuveiro"],
servico: ["hid-pia-cozinha", "hid-tanque-lavar"],
registros: ["hid-registro-gaveta", "hid-registro-pressao", "hid-registro-esfera"],
esgoto: ["hid-caixa-sifonada", "hid-ralo", "hid-ralo-linear", "hid-caixa-gordura", "hid-caixa-inspecao"],
reserv: ["hid-caixa-dagua", "hid-cisterna"],
reservGr: ["hid-caixa-dagua", "hid-cisterna", "hid-reservatorio-tanque"],
trat: ["hid-tanque-ret-esgoto", "hid-sumidouro", "hid-vala-infiltracao"],
tratInd: ["hid-tanque-ret-esgoto", "hid-tanque-ret-agua", "hid-tanque-cil-esgoto", "hid-tanque-cil-agua", "hid-sumidouro", "hid-vala-infiltracao"],
drenoClim: ["ra-clim-condensadora", "ra-clim-suporte-condensadora", "ra-clim-sifao-dreno", "ra-clim-bomba-dreno"]
};
function t() { var Z = [], _ = {}; Array.prototype.slice.call(arguments).forEach(function ($) { j($).forEach(function (aa) { if (!_[aa]) { _[aa] = 1; Z.push(aa); } }); }); return Z; }
var u = [
{ id: "residencial_unifamiliar", nome: "Residencial unifamiliar", uso: "residencial_unifamiliar", ocup: "A-1",
descricao: "Casa: banheiros e cozinha com louças de uso residencial, água quente por aquecedor, pluvial, reservação superior e inferior, split com dreno.",
sistemas: ["agua_fria", "agua_quente", "esgoto", "ventilacao", "pluvial", "frigorigeno", "dreno"],
dim: { aq: true, ap: true, inc: false, tr: false, ind: false },
familias: t(s.banhoRes, s.servico, s.registros, s.esgoto, s.reserv, s.trat),
clim: { edificacao: "residencial", usos: ["dormitorio", "sala", "cozinha"], pmoc: "uso privado: conferir o alcance na Lei 13.589/2018",
familias: t(["ra-clim-evap-hiwall"], s.drenoClim) },
decisoes: ["Existe rede pública de esgoto? Se não, ligar o tratamento (fossa, filtro, sumidouro ou vala) na aba de tratamento.",
"Aquecimento: o padrão é aquecedor de passagem a gás; trocar por acumulação, solar ou elétrico conforme o projeto.",
"Incêndio: o enquadramento (A-1) é da tabela in.it01; a exigência de rede de hidrantes quem diz é o cálculo, ligando o incêndio."] },
{ id: "residencial_multifamiliar", nome: "Residencial multifamiliar (predial)", uso: "residencial_multifamiliar", ocup: "A-2",
descricao: "Edifício de apartamentos: prumadas, reservação superior e inferior, água quente, pluvial, incêndio e split multi com dreno.",
sistemas: ["agua_fria", "agua_quente", "esgoto", "ventilacao", "pluvial", "incendio", "frigorigeno", "dreno"],
dim: { aq: true, ap: true, inc: true, tr: false, ind: false },
familias: t(s.banhoRes, s.servico, s.registros, s.esgoto, s.reservGr, s.trat),
clim: { edificacao: "residencial", usos: ["dormitorio", "sala", "cozinha"], pmoc: "conferir o alcance (áreas comuns e de uso coletivo) na Lei 13.589/2018",
familias: t(["ra-clim-evap-hiwall", "ra-clim-condensadora-multi"], s.drenoClim) },
decisoes: ["Altura, número de pavimentos e área para o incêndio: o cálculo pede; sem eles fica pendente.",
"Aquecimento central ou individual por apartamento: a tela parte do individual (passagem a gás).",
"Esgoto: confirmar a ligação à rede pública."] },
{ id: "comercial_loja", nome: "Comercial / loja", uso: "comercial", ocup: "C-2",
descricao: "Loja ou galeria: sanitários de público e funcionários, copa, pluvial, incêndio e climatização por cassete e duto.",
sistemas: ["agua_fria", "esgoto", "ventilacao", "pluvial", "incendio", "frigorigeno", "dreno"],
dim: { aq: false, ap: true, inc: true, tr: false, ind: false },
familias: t(s.banhoCom, ["hid-pia-cozinha"], s.registros, s.esgoto, s.reserv, s.trat),
clim: { edificacao: "comercial", usos: ["loja"], pmoc: "ambiente de uso público e coletivo: PMOC conforme a Lei 13.589/2018 (texto fora do acervo: conferir)",
familias: t(["ra-clim-evap-cassete", "ra-clim-evap-duto", "ra-clim-evap-pisoteto", "ra-clim-condensadora-multi", "ra-clim-grelha-difusor"], s.drenoClim) },
decisoes: ["Divisão de ocupação: C-2 (carga de incêndio média ou alta) é o lado seguro; C-1 se a carga for baixa — o RT enquadra.",
"Água quente só se houver ponto (copa, vestiário): ligar na aba de água quente.",
"Esgoto: confirmar a ligação à rede pública."] },
{ id: "escritorio", nome: "Escritório", uso: "escritorio", ocup: "D-1",
descricao: "Escritório corporativo: sanitários coletivos, copa, pluvial, incêndio e climatização por cassete e duto.",
sistemas: ["agua_fria", "esgoto", "ventilacao", "pluvial", "incendio", "frigorigeno", "dreno"],
dim: { aq: false, ap: true, inc: true, tr: false, ind: false },
familias: t(s.banhoColet, ["hid-pia-cozinha"], s.registros, s.esgoto, s.reserv, s.trat),
clim: { edificacao: "comercial", usos: ["escritorio", "reuniao"], pmoc: "ambiente de uso público e coletivo: PMOC conforme a Lei 13.589/2018 (texto fora do acervo: conferir)",
familias: t(["ra-clim-evap-cassete", "ra-clim-evap-duto", "ra-clim-evap-hiwall", "ra-clim-condensadora-multi", "ra-clim-grelha-difusor"], s.drenoClim) },
decisoes: ["Pessoas por m²: a ocupação vem da tabela cl.ocupacao.densidade; informe o número real se for diferente.",
"Esgoto: confirmar a ligação à rede pública."] },
{ id: "escola", nome: "Escola", uso: "escola_externato", ocup: "E-1",
descricao: "Escola (externato): sanitários coletivos por pavimento, bebedouros e cozinha de apoio, pluvial, incêndio e climatização das salas.",
sistemas: ["agua_fria", "esgoto", "ventilacao", "pluvial", "incendio", "frigorigeno", "dreno"],
dim: { aq: false, ap: true, inc: true, tr: false, ind: false },
familias: t(s.banhoColet, ["hid-pia-cozinha", "hid-tanque-lavar"], s.registros, s.esgoto, s.reservGr, s.trat),
clim: { edificacao: "comercial", usos: ["escola", "reuniao"], pmoc: "ambiente de uso público e coletivo: PMOC conforme a Lei 13.589/2018 (texto fora do acervo: conferir)",
familias: t(["ra-clim-evap-hiwall", "ra-clim-evap-cassete", "ra-clim-condensadora-multi", "ra-clim-grelha-difusor"], s.drenoClim) },
decisoes: ["Tipo de escola (externato, semi-internato, internato, creche): o `uso` do HidNormas troca de acordo; E-5 para creche.",
"Alunos e funcionários: informe o porte; o padrão da tela é só ponto de partida.",
"Esgoto: confirmar a ligação à rede pública."] },
{ id: "saude_clinica", nome: "Saúde (clínica / ambulatório)", uso: "ambulatorio", ocup: "H-6",
descricao: "Clínica ou consultório sem internação: sanitários, lavatórios nas salas, água quente, pluvial, incêndio e climatização.",
sistemas: ["agua_fria", "agua_quente", "esgoto", "ventilacao", "pluvial", "incendio", "frigorigeno", "dreno"],
dim: { aq: true, ap: true, inc: true, tr: false, ind: false },
familias: t(s.banhoColet, ["hid-pia-cozinha", "hid-ducha-higienica", "hid-misturador"], s.registros, s.esgoto, s.reservGr, s.trat),
clim: { edificacao: "comercial", usos: ["outro"], pmoc: "ambiente de uso público e coletivo: PMOC conforme a Lei 13.589/2018 (texto fora do acervo: conferir)",
familias: t(["ra-clim-evap-hiwall", "ra-clim-evap-cassete", "ra-clim-evap-duto", "ra-clim-condensadora-multi", "ra-clim-grelha-difusor"], s.drenoClim) },
decisoes: ["Clínica sem uso mapeado no ClimCarga (a tabela de densidade tem `saude_eas`, mas o motor ainda não mapeia): informe pessoas e atividade por ambiente.",
"Com internação ou centro cirúrgico a divisão passa a H-3 e há exigências próprias (RDC 50 da Anvisa, fora do acervo): não coberto por este template.",
"Esgoto: confirmar a ligação à rede pública."] },
{ id: "restaurante", nome: "Restaurante", uso: "restaurante", ocup: "F-8",
descricao: "Restaurante: cozinha com caixa de gordura, sanitários de público e equipe, água quente, pluvial, incêndio e climatização do salão.",
sistemas: ["agua_fria", "agua_quente", "esgoto", "ventilacao", "pluvial", "incendio", "frigorigeno", "dreno"],
dim: { aq: true, ap: true, inc: true, tr: false, ind: false },
familias: t(s.banhoColet, s.servico, s.registros, s.esgoto, s.reservGr, s.trat),
clim: { edificacao: "comercial", usos: ["restaurante", "cozinha"], pmoc: "ambiente de uso público e coletivo: PMOC conforme a Lei 13.589/2018 (texto fora do acervo: conferir)",
familias: t(["ra-clim-evap-cassete", "ra-clim-evap-duto", "ra-clim-evap-pisoteto", "ra-clim-condensadora-multi", "ra-clim-grelha-difusor"], s.drenoClim) },
decisoes: ["Refeições por dia e área do salão: o porte da tela é só ponto de partida.",
"Gordura: toda a cozinha passa por caixa de gordura antes da rede; dimensão da caixa e destino conforme o cálculo e a concessionária.",
"Esgoto: confirmar a ligação à rede pública."] },
{ id: "industria", nome: "Indústria", uso: "industria", ocup: "I-1",
descricao: "Indústria: sanitários e vestiários, reservação grande, pluvial, incêndio, tanques e disposição; a rede de fluido industrial fica desligada até o RT escolher o fluido.",
sistemas: ["agua_fria", "esgoto", "ventilacao", "pluvial", "incendio", "industrial", "frigorigeno", "dreno"],
dim: { aq: false, ap: true, inc: true, tr: false, ind: false },
familias: t(s.banhoColet, ["hid-pia-cozinha", "hid-tanque-lavar"], s.registros, s.esgoto, s.reservGr, s.tratInd),
clim: { edificacao: "comercial", usos: ["escritorio", "outro"], pmoc: "ambiente de uso público e coletivo (áreas administrativas): PMOC conforme a Lei 13.589/2018 (texto fora do acervo: conferir)",
familias: t(["ra-clim-evap-hiwall", "ra-clim-evap-duto", "ra-clim-condensadora-multi", "ra-clim-grelha-difusor"], s.drenoClim) },
decisoes: ["Divisão I-1 (carga até a menor faixa da tabela) é o ponto de partida; I-2 e I-3 dependem da carga de incêndio real — o RT enquadra.",
"Fluido industrial: escolher fluido, estado, temperatura e pressão na aba de fluidos antes de ligá-la.",
"Efluente industrial: tratamento próprio e licença ambiental estão fora deste template.",
"Esgoto sanitário: confirmar a ligação à rede pública."] }
];
function v(Z) { var _ = null; u.forEach(function ($) { if ($.id === Z) _ = $; }); return _; }
var w = [
{ nome: "RA_Sistema", tipo: "texto", grupo: "Instalações", descricao: "Sistema do trecho/peça (AF, AQ, ES, VE, AP, IN, IND…): o mesmo do modelo" },
{ nome: "RA_DN", tipo: "inteiro", grupo: "Instalações", descricao: "Diâmetro nominal (mm) — o do cálculo depois de Aplicar" },
{ nome: "RA_Material", tipo: "texto", grupo: "Instalações", descricao: "Material do trecho (lista do sistema no js/biminst.js)" },
{ nome: "RA_Pavimento", tipo: "texto", grupo: "Identidade", descricao: "Pavimento (nível da obra)" },
{ nome: "RA_Ambiente", tipo: "texto", grupo: "Identidade", descricao: "Ambiente molhado (banheiro, cozinha…) — o do isométrico" },
{ nome: "RA_Folha", tipo: "texto", grupo: "Documentação", descricao: "Folha onde a peça aparece (HID-01…): carimbo da prancha" }
];
var x = [
{ id: "disc-agua-fria", nome: "Água fria", prefixo: "AF", sistemas: ["agua_fria"], liga: {}, modelos: ["inst-planta-agua", "inst-isometrico", "inst-detalhe", "inst-3d-coordenacao"],
familias: t(s.banhoRes, s.banhoCom, s.servico, s.registros, s.reservGr, ["hid-bomba"]),
parametros: [{ nome: "AF_Pressao_kPa", tipo: "numero", grupo: "Cálculo", descricao: "Pressão dinâmica no ponto (resultado do cálculo)" }, { nome: "AF_Vazao_Ls", tipo: "numero", grupo: "Cálculo", descricao: "Vazão de projeto do trecho (resultado)" }],
descricao: "Água fria: alimentação, reservação, barrilete, colunas, ramais e sub-ramais; registros e louças; plantas, isométricos por banheiro, esquema vertical e detalhes (kit da bacia, barrilete, reservatório).",
decisoes: ["Alimentação: rede pública direta, indireta (reservatório superior) ou mista — informar na aba de alimentação.", "Material: PVC soldável é o padrão; PPR, CPVC ou cobre conforme o projeto."] },
{ id: "disc-agua-quente", nome: "Água quente", prefixo: "AQ", sistemas: ["agua_quente"], liga: { aq: true }, modelos: ["inst-planta-agua", "inst-isometrico", "inst-detalhe", "inst-3d-coordenacao"],
familias: t(["hid-aquecedor-gas", "hid-misturador", "hid-chuveiro", "hid-registro-pressao", "hid-registro-gaveta"]),
parametros: [{ nome: "AQ_Temperatura_C", tipo: "numero", grupo: "Cálculo", descricao: "Temperatura de projeto do ponto (do cálculo; a tabela é a da norma pelo HidNormas)" }, { nome: "AQ_Isolamento", tipo: "texto", grupo: "Instalações", descricao: "Isolamento térmico do trecho (especificação)" }],
descricao: "Água quente: aquecedor (passagem a gás por padrão), misturadores e pontos; PPR por padrão; plantas e isométricos de água quente.",
decisoes: ["Aquecimento: passagem a gás é o padrão da tela; acumulação, solar ou elétrico é decisão do RT."] },
{ id: "disc-esgoto", nome: "Esgoto e ventilação", prefixo: "ES", sistemas: ["esgoto", "ventilacao"], liga: {}, modelos: ["inst-planta-esgoto", "inst-isometrico", "inst-detalhe", "inst-3d-coordenacao"],
familias: t(s.esgoto, ["hid-caixa-areia"], s.banhoRes, s.servico),
parametros: [{ nome: "ES_Declividade_pct", tipo: "numero", grupo: "Cálculo", descricao: "Declividade do trecho (a do modelo, conferida pelo cálculo)" }, { nome: "ES_UHC", tipo: "numero", grupo: "Cálculo", descricao: "Unidades Hunter de contribuição acumuladas (resultado)" }],
descricao: "Esgoto sanitário e ventilação: ramais, caixa sifonada, tubo de queda, coluna e ramal de ventilação, subcoletor, caixas de inspeção e de gordura; seta de escoamento e declividade em cada trecho.",
decisoes: ["Destino: rede pública ou tratamento (fossa, filtro, sumidouro) — ligar o tratamento se não houver rede."] },
{ id: "disc-pluvial", nome: "Águas pluviais", prefixo: "AP", sistemas: ["pluvial"], liga: { ap: true }, modelos: ["inst-planta-esgoto", "inst-isometrico", "inst-detalhe", "inst-3d-coordenacao"],
familias: t(["hid-ralo", "hid-caixa-areia", "hid-caixa-inspecao", "hid-cisterna"]),
parametros: [{ nome: "AP_Area_m2", tipo: "numero", grupo: "Cálculo", descricao: "Área de contribuição do condutor/calha" }, { nome: "AP_Intensidade_mmh", tipo: "numero", grupo: "Cálculo", descricao: "Intensidade de chuva adotada (informada com a fonte)" }],
descricao: "Águas pluviais: calhas, condutores verticais e horizontais, caixas de areia/inspeção e aproveitamento de chuva (cisterna).",
decisoes: ["Intensidade de chuva da cidade: informar com a fonte (sem fonte fica pendente)."] },
{ id: "disc-incendio", nome: "Incêndio (hidrantes, chuveiros automáticos e extintores)", prefixo: "INC", sistemas: ["incendio"], liga: { inc: true }, modelos: ["inst-3d-coordenacao", "inst-isometrico", "inst-detalhe"],
familias: t(["hid-hidrante-abrigo", "hid-extintor", "hid-sprinkler", "hid-bomba", "hid-reservatorio-tanque", "hid-registro-gaveta"]),
parametros: [{ nome: "INC_Ocupacao", tipo: "texto", grupo: "Cálculo", descricao: "Divisão de ocupação (tabela in.it01) — enquadramento do RT" }, { nome: "INC_Risco", tipo: "texto", grupo: "Cálculo", descricao: "Classe de risco dos chuveiros automáticos (resultado)" }],
descricao: "Incêndio: rede de hidrantes/mangotinhos, chuveiros automáticos e extintores; planta com raio de cobertura, bomba e reserva técnica.",
decisoes: ["Enquadramento (ocupação, altura, área) e exigências: do RT, pela tabela da IT; o template só liga o cálculo."] },
{ id: "disc-gas", nome: "Gás combustível (GN/GLP)", prefixo: "GAS", sistemas: ["industrial"], liga: { ind: true }, fluido: "gn", modelos: ["inst-3d-coordenacao", "inst-isometrico", "inst-detalhe"],
familias: t(["hid-aquecedor-gas", "hid-registro-esfera"]),
parametros: [{ nome: "GAS_Tipo", tipo: "texto", grupo: "Cálculo", descricao: "GN ou GLP (o motor de fluidos industriais calcula pelo anexo da norma de gás)" }, { nome: "GAS_Pressao_kPa", tipo: "numero", grupo: "Cálculo", descricao: "Pressão manométrica de operação" }],
descricao: "Gás combustível residencial/comercial (GN ou GLP) pela rede de fluidos: trechos, registros de esfera, aquecedor; o cálculo usa o fluido \"gn\" ou \"glp\" do motor de fluidos industriais.",
decisoes: ["Fluido: GN é o padrão; GLP se não houver rede da concessionária.", "Material: o primeiro da lista do sistema (aço carbono); cobre ou PEAD conforme o projeto e a concessionária."] },
{ id: "disc-climatizacao", nome: "Climatização", prefixo: "CLI", sistemas: ["frigorigeno", "dreno"], liga: {}, clima: true, modelos: ["inst-3d-coordenacao", "inst-detalhe"],
familias: t(["ra-clim-evap-hiwall", "ra-clim-evap-cassete", "ra-clim-evap-duto", "ra-clim-evap-pisoteto", "ra-clim-condensadora", "ra-clim-condensadora-multi", "ra-clim-grelha-difusor"], s.drenoClim),
parametros: [{ nome: "CLI_Carga_W", tipo: "numero", grupo: "Cálculo", descricao: "Carga térmica do ambiente (resultado do cálculo hora a hora)" }, { nome: "CLI_Capacidade_BTUh", tipo: "numero", grupo: "Instalações", descricao: "Capacidade do equipamento escolhido" }],
descricao: "Climatização: evaporadoras, condensadoras, linhas frigorígenas (líquido e sucção), dreno de condensado e dutos; carga térmica por ambiente e as pranchas CLI.",
decisoes: ["Tipo de edificação e uso dos ambientes: o template parte de comercial; residencial muda a ocupação.", "PMOC: conferir o alcance da Lei 13.589/2018 para a obra."] },
{ id: "disc-industrial", nome: "Fluidos industriais", prefixo: "IND", sistemas: ["industrial"], liga: { ind: true }, modelos: ["inst-3d-coordenacao", "inst-isometrico", "inst-detalhe"],
familias: t(["hid-registro-esfera", "hid-registro-gaveta", "hid-bomba"], s.tratInd),
parametros: [{ nome: "IND_Fluido", tipo: "texto", grupo: "Cálculo", descricao: "Fluido (água, vapor, ar comprimido, óleo, gás)" }, { nome: "IND_Classe_Pressao", tipo: "texto", grupo: "Cálculo", descricao: "Classe de pressão do trecho (resultado)" }],
descricao: "Fluidos industriais: ar comprimido, vapor e condensado, óleo térmico, água gelada/industrial; classe de pressão, dilatação e golpe por trecho.",
decisoes: ["Fluido, estado, temperatura e pressão: escolher na aba de fluidos antes de ligar."] },
{ id: "disc-tratamento", nome: "Tratamento (fossa, filtro, ETE, ETA)", prefixo: "TRA", sistemas: ["esgoto"], liga: { tr: true }, modelos: ["inst-planta-esgoto", "inst-detalhe", "inst-3d-coordenacao"],
familias: t(s.tratInd, ["hid-caixa-inspecao", "hid-caixa-gordura"]),
parametros: [{ nome: "TRA_Contribuicao_Ld", tipo: "numero", grupo: "Cálculo", descricao: "Contribuição diária de esgoto (resultado)" }, { nome: "TRA_Infiltracao", tipo: "texto", grupo: "Cálculo", descricao: "Coeficiente de infiltração do solo (ensaio informado)" }],
descricao: "Tratamento: tanque séptico, filtro anaeróbio, sumidouro ou vala de infiltração; ETE e ETA paramétricas; planta e corte das unidades cotados.",
decisoes: ["Ensaio de infiltração do solo: sem ele o sumidouro fica pendente.", "Escopo acima do limite do tanque: passa para ETE (o cálculo avisa)."] }
];
var y = { id: "disc-completo", nome: "Hidrossanitário completo", prefixo: "HID", completo: true,
descricao: "Todas as disciplinas juntas: água fria e quente, esgoto e ventilação, pluvial, incêndio, gás, climatização, fluidos e tratamento — um conjunto de pranchas único (HID-01…).",
decisoes: ["Disciplinas sem uso na obra ficam desligadas na tela do cálculo: ligar o que a obra tem."] };
(function () {
var Z = [], _ = [], $ = [], aa = [], ba = [];
x.forEach(function (ca) {
ca.sistemas.forEach(function (da) { if (Z.indexOf(da) < 0) Z.push(da); });
_ = t(_, ca.familias); $ = $.concat(ca.parametros); ca.modelos.forEach(function (da) { if (aa.indexOf(da) < 0) aa.push(da); });
});
aa.unshift("inst-planta-completo");
y.sistemas = m.filter(function (ca) { return Z.indexOf(ca) >= 0; }); y.familias = _; y.parametros = $; y.modelos = aa;
y.liga = { aq: true, ap: true }; y.clima = true; void ba;
})();
var z = x.concat([y]);
function A(Z) { var _ = null; z.forEach(function ($) { if ($.id === Z) _ = $; }); return _; }
function B() { return b("BimInstGeoDados", "biminstgeodados.js"); }
function C() { var Z = b("BimInstPadrao", "biminstpadrao.js"); return Z && Z.pronto && Z.pronto() ? Z : null; }
function D() { return b("BimInstNivel", "biminstnivel.js"); }
function E() { return b("HidPranchas", "hidpranchas.js"); }
function F(Z) {
var _ = B(), $ = f(), aa = $ ? $.MATERIAIS : {}, ba = [];
Z.forEach(function (ca) {
j(ca.materiaisPermitidos).forEach(function (da) {
var ea = _ && _.tubos ? _.tubos[da] : null, fa = ea && ea.dns ? Object.keys(ea.dns).map(Number).filter(function (ga) { return isFinite(ga); }).sort(function (ga, ha) { return ga - ha; }) : [];
ba.push({ sistema: ca.id, material: da, nome: aa[da] ? aa[da].nome : da, padrao: da === ca.material, norma: ea ? ea.norma : (aa[da] ? aa[da].norma || null : null), dns: fa,
conexoes: _ && _.conexoes && _.conexoes[da] ? Object.keys(_.conexoes[da]) : [], semCatalogo: !ea });
});
});
return ba;
}
function G(Z) {
var _ = C(), $ = D(), aa = [];
Z.modelos.forEach(function (ba) {
var ca = _ ? _.modelo(ba) : null;
if (!ca) { aa.push({ id: ba, ausente: true }); return; }
var da = ca.tipoVista === "3d" ? "3d" : ca.tipoVista;
aa.push({ id: ca.id, nome: ca.nome, tipoVista: ca.tipoVista, escala: ca.valores && ca.valores.escala || null,
nivelDetalhe: (ca.valores && ca.valores.nivelDetalhe) || ($ ? $.padraoVista(da) : null), filtros: ca.valores ? ca.valores.filtros || null : null });
});
return aa;
}
function H(Z) {
var _ = C(), $ = _ ? _.dados() : null;
return { tubo: $ && $.rotulos ? k($.rotulos.tubo) : null, peca: $ && $.rotulos ? k($.rotulos.peca) : null, pecas: $ && $.rotulos ? k($.rotulos.pecas) : null,
setaFluxo: $ && $.rotulos ? k($.rotulos.setaFluxo) : null, sistemas: Z.sistemas.slice(),
aviso: "formato do rótulo do padrão de apresentação (js/biminstpadrao.js rotuloTrecho/rotuloPeca); o número vem do modelo e do cálculo" };
}
function I(Z) {
var _ = E(), $ = _ && _.configPadrao ? _.configPadrao() : { conjuntos: {} };
$.prefixo = Z.prefixo;
$.sistemas = Z.completo ? [] : Z.sistemas.filter(function (aa) { return aa !== "ventilacao" && aa !== "frigorigeno" && aa !== "dreno"; }).concat(Z.liga && Z.liga.tr ? ["tratamento"] : []);
if (Z.id === "disc-incendio") $.conjuntos = { plantas: true, cortes: false, isometricos: false, esquema: false, detalhes: false, quadro: true };
if (Z.id === "disc-tratamento") $.conjuntos = { plantas: true, cortes: false, isometricos: false, esquema: false, detalhes: true, quadro: true };
if (Z.id === "disc-climatizacao") { $.conjuntos = { plantas: false, cortes: false, isometricos: false, esquema: false, detalhes: false, quadro: true }; $.pranchasClima = "CLI-01 a CLI-04 (js/climpranchas.js)"; }
return $;
}
function J(Z) {
var _ = f(), $ = _ ? _.SISTEMAS : {}, aa = C(), ba = [], ca = [], da = [];
var ea = m.filter(function (ma) { return l(Z.sistemas, ma); }).map(function (ma) {
var na = $[ma] || {}, oa = aa ? aa.sistema(ma) : null, pa = na.material ? na.material : null;
return { id: ma, nome: na.nome || ma, abrev: na.abrev || "", cor: na.cor || null, material: pa, materialNome: pa && _ && _.MATERIAIS[pa] ? _.MATERIAIS[pa].nome : null,
materiaisPermitidos: k(j(na.materiais)), layer: o[ma] || null, pena: oa ? oa.mm : (p[ma] == null ? null : p[ma]), linha: oa ? oa.padrao : null, corDe: oa ? "padrão de apresentação" : "cor RA (sem filtro na fonte)" };
});
Z.familias.forEach(function (ma) { var na = Q(ma); if (na) ca.push(k(na)); else da.push(ma); });
ea.forEach(function (ma) { if (!ma.layer) ba.push("sistema \"" + ma.nome + "\" sem layer no PADRAO-PRANCHA-HIDRO: layer a definir (não inventado)"); });
var fa = ea.map(function (ma) { var na = aa ? aa.filtroDoSistema(ma.id) : null; return { id: na && na.id || "filtro-" + ma.id, nome: ma.abrev + " — " + ma.nome, sistema: ma.id, cor: ma.cor, layer: ma.layer, pena: ma.pena, regra: na ? na.regras || na.regra || null : null }; });
var ga = D(), ha = I(Z), ia = h(), ja = {};
if (ia && ia.obter) { try { var ka = ia.obter("ra-tpl-residencial-terreo", { obter: function () { return null; } }); ja = ka && ka.estilos2d ? k(ka.estilos2d) : {}; } catch (ma) { ja = {}; } }
var la = Z.liga || {};
return {
nome: "RA — " + Z.nome, descricao: Z.descricao, niveis: [], tiposParede: [], tiposLaje: [], materiais: L(ea), estilos2d: ja,
prancha: { formato: "A1", orientacao: "paisagem", carimbo: { modelo: "RA" }, codigo: Z.prefixo, padrao: "docs/hidro/PADRAO-PRANCHA-HIDRO.md v1.0",
coluna: [{ titulo: "Notas", itens: k(r) }], gerar: ha },
familias: ca,
hidro: {
versao: 2, tipo: "disciplina", id: Z.id, disciplina: Z.nome, prefixo: Z.prefixo,
sistemas: ea, tiposTubo: F(ea), filtros: fa, modelosVista: G(Z),
nivelDetalhe: ga ? k(ga.PADRAO_VISTA) : null, pranchas: ha, rotulos: H(Z),
parametrosProjeto: w.concat(Z.parametros || []),
dimensionamento: { aq: { ligado: !!la.aq }, ap: { ligado: !!la.ap }, inc: { ligado: !!la.inc }, tr: { ligado: !!la.tr }, ind: { ligado: !!la.ind, fluido: Z.fluido || null } },
clima: Z.clima ? { ligado: true, edificacao: "comercial", aviso: "uso e ocupação por ambiente na tela da climatização" } : null,
familiasIds: Z.familias.slice(), decisoes: k(Z.decisoes),
avisos: ba.concat(da.map(function (ma) { return "família " + ma + " não carregou: template sem ela"; }))
}
};
}
function K(Z) {
var _ = f(), $ = _ ? _.SISTEMAS : {}, aa = _ ? _.MATERIAIS : {};
return m.filter(function (ba) { return l(Z.sistemas, ba); }).map(function (ba) {
var ca = $[ba] || {}, da = ca.material || null;
return { id: ba, nome: ca.nome || ba, abrev: ca.abrev || "", cor: ca.cor || null, material: da, materialNome: da && aa[da] ? aa[da].nome : null,
materiaisPermitidos: k(j(ca.materiais)), layer: o[ba] || null, pena: p[ba] == null ? null : p[ba] };
});
}
function L(Z) {
var _ = f(), $ = _ ? _.MATERIAIS : {}, aa = {}, ba = [];
Z.forEach(function (ca) {
if (!ca.material || aa[ca.material]) return;
aa[ca.material] = 1;
var da = $[ca.material] || {};
ba.push({ nome: da.nome || ca.material, id: ca.material, cor: ca.cor, classe: n[ca.material] || null, pesoEspecifico: null, fonte: da.norma || "" });
});
return ba;
}
function M(Z, _) {
var $ = [], aa = _.map(function (ba) { return ba.id; });
["agua_fria", "agua_quente", "esgoto", "pluvial"].forEach(function (ba) { if (l(aa, ba)) $.push({ tipo: "planta", sistema: ba, titulo: "PLANTA DE " + q[ba] + " (uma por pavimento)" }); });
if (l(aa, "incendio")) $.push({ tipo: "incendio", sistema: "incendio", titulo: "PLANTA DE INCÊNDIO - HIDRANTES E EXTINTORES (uma por pavimento)" });
if (l(aa, "industrial")) $.push({ tipo: "planta", sistema: "industrial", titulo: "PLANTA DE FLUIDO INDUSTRIAL (se ligado)" });
$.push({ tipo: "tratamento", sistema: "tratamento", titulo: "TRATAMENTO - PLANTA E CORTE DAS UNIDADES (se ligado)" });
["agua_fria", "esgoto"].forEach(function (ba) { if (l(aa, ba)) $.push({ tipo: "isometrico", sistema: ba, titulo: "ISOMÉTRICO DE " + q[ba] + " (um por ambiente molhado)" }); });
$.push({ tipo: "esquema", sistema: "agua_fria+esgoto", titulo: "ESQUEMA VERTICAL - ÁGUA FRIA E ESGOTO" });
$.push({ tipo: "detalhes", sistema: "todos", titulo: "DETALHES TÍPICOS" });
return $;
}
function N(Z) {
var _ = Z.dim || {};
return {
uso: Z.uso,
aq: { ligado: !!_.aq, tipo: "passagem", energia: "gas" },
ap: { ligado: !!_.ap },
inc: { ligado: !!_.inc, ocupacao: Z.ocup },
tr: { ligado: !!_.tr },
ind: { ligado: !!_.ind }
};
}
function O(Z) {
return {
programa: ["programa.consumo_per_capita", "programa.populacao", "programa.reservacao", "programa.aparelhos_minimos"],
agua_fria: ["af.pressao.dinamica_minima_ponto", "af.velocidade.maxima"],
esgoto: ["es.declividade_minima", "es.uhc_aparelhos"],
incendio: ["in.it01.classificacao_ocupacao", "in.it01.exigencias_por_ocupacao"],
clima: ["cl.ocupacao.densidade", "cl.pessoas.calor", "cl.ar_exterior_re9_2003", "cl.condicoes_externas_mg_ashrae_tmyx"],
aviso: "Chaves do HidNormas: o valor é lido da tabela no cálculo, com edição e página. O template não guarda número de norma."
};
}
function P(Z) {
var _ = Z.clim || {};
return { ligado: true, edificacao: _.edificacao, usos: k(_.usos), familias: k(_.familias),
condicaoInterna: "centro da faixa de verão da tabela cl.ar_exterior_re9_2003 (padrão do motor, sem digitar)",
ocupacao: "densidade da tabela cl.ocupacao.densidade pelo uso do ambiente; pessoas informadas no ambiente valem mais",
pmoc: _.pmoc };
}
function Q(Z) {
var _ = [c(), d(), e()], $, aa;
for ($ = 0; $ < _.length; $++) { if (_[$]) { try { aa = _[$].porId(Z); } catch (ba) { aa = null; } if (aa) return aa; } }
return null;
}
function R(Z) {
var _ = v(Z); if (!_) { var $ = A(Z); return $ ? J($) : null; }
var aa = K(_), ba = [], ca = [], da = [];
_.familias.concat(_.clim.familias).forEach(function (ia) {
var ja = Q(ia);
if (ja) ca.push(k(ja)); else da.push(ia);
});
aa.forEach(function (ia) { if (!ia.layer) ba.push("sistema \"" + ia.nome + "\" sem layer no PADRAO-PRANCHA-HIDRO: layer a definir (não inventado)"); });
var ea = h(), fa = {};
if (ea && ea.obter) { try { var ga = ea.obter("ra-tpl-residencial-terreo", { obter: function () { return null; } }); fa = ga && ga.estilos2d ? k(ga.estilos2d) : {}; } catch (ia) { fa = {}; } }
var ha = {
nome: "RA — Hidrossanitário e climatização · " + _.nome,
descricao: _.descricao,
niveis: [],
tiposParede: [], tiposLaje: [],
materiais: L(aa),
estilos2d: fa,
prancha: { formato: "A1", orientacao: "paisagem", carimbo: { modelo: "RA" }, codigo: "HID", padrao: "docs/hidro/PADRAO-PRANCHA-HIDRO.md v1.0",
folhas: M(_, aa), coluna: [{ titulo: "Notas", itens: k(r) }] },
familias: ca,
hidro: {
versao: 1, id: _.id, uso: _.uso,
sistemas: aa,
filtros: aa.map(function (ia) { return { id: "filtro-" + ia.id, nome: ia.abrev + " — " + ia.nome, sistema: ia.id, cor: ia.cor, layer: ia.layer, pena: ia.pena }; }),
dimensionamento: N(_),
clima: P(_),
normas: O(_),
familiasIds: _.familias.concat(_.clim.familias),
decisoes: k(_.decisoes),
avisos: ba.concat(da.map(function (ia) { return "família " + ia + " não carregou: template sem ela"; }))
}
};
return ha;
}
function S() {
return u.map(function (Z) {
var _ = K(Z);
return { id: Z.id, nome: Z.nome, descricao: Z.descricao, uso: Z.uso, ocupacao: Z.ocup,
sistemas: _.map(function ($) { return $.id; }), familias: Z.familias.length + Z.clim.familias.length, decisoes: Z.decisoes.length };
});
}
function T(Z, _) {
var $ = g(), aa = R(Z);
if (!$) throw new Error("hidtemplates: js/opformato.js não carregou");
if (!aa) throw new Error("hidtemplates: template \"" + Z + "\" não existe");
return $.templateParaArquivo(aa, _ || { app: "OrçaPRO", autor: "RA Engenharia", descricao: aa.descricao });
}
function U(Z, _) {
var $ = v(_);
if (!$ && A(_)) return V(Z, A(_));
if (!$) return { ok: false, erros: ["template \"" + i(_) + "\" não existe"], estado: k(Z || {}), mudancas: [] };
var aa = Z && typeof Z === "object" ? Z : {}, ba = k(aa), ca = [];
function da(ia, ja, ka) {
var la = ia ? (ba[ia] = ba[ia] && typeof ba[ia] === "object" ? ba[ia] : {}) : ba;
var ma = la[ja];
if (JSON.stringify(ma) !== JSON.stringify(ka)) { ca.push({ campo: (ia ? ia + "." : "") + ja, de: ma === undefined ? null : ma, para: ka }); la[ja] = k(ka); }
}
var ea = N($);
da(null, "uso", ea.uso);
var fa = [];
["aq", "ap", "inc", "tr", "ind"].forEach(function (ia) {
Object.keys(ea[ia]).forEach(function (ja) {
var ka = ea[ia][ja];
if (ja === "ligado" && !ka && aa[ia] && aa[ia].ligado === true) { ka = true; fa.push(ia + ".ligado"); }
da(ia, ja, ka);
});
});
da(null, "clima", P($));
da(null, "hidTemplate", $.id);
var ga = K($), ha = R(_);
return { ok: true, id: $.id, nome: $.nome, estado: ba, mudancas: ca, sistemas: ga, materiais: L(ga),
familias: $.familias.concat($.clim.familias), filtros: ha.hidro.filtros, prancha: ha.prancha,
preservados: fa, naoToca: ["valores (porte)", "populacao", "alim (alimentação)", "rec (recalque)"], decisoes: k($.decisoes), avisos: k(ha.hidro.avisos) };
}
function V(Z, _) {
var $ = Z && typeof Z === "object" ? Z : {}, aa = k($), ba = [];
function ca(ea, fa, ga) {
var ha = ea ? (aa[ea] = aa[ea] && typeof aa[ea] === "object" ? aa[ea] : {}) : aa;
if (JSON.stringify(ha[fa]) !== JSON.stringify(ga)) { ba.push({ campo: (ea ? ea + "." : "") + fa, de: ha[fa] === undefined ? null : ha[fa], para: ga }); ha[fa] = k(ga); }
}
Object.keys(_.liga || {}).forEach(function (ea) { if (_.liga[ea]) ca(ea, "ligado", true); });
if (_.fluido && !(aa.ind && aa.ind.fluido)) ca("ind", "fluido", { tipo: _.fluido });
if (_.clima && !(aa.clima && aa.clima.ligado)) ca(null, "clima", { ligado: true, edificacao: "comercial", usos: [] });
ca(null, "hidTemplate", _.id);
var da = J(_);
return { ok: true, id: _.id, nome: _.nome, estado: aa, mudancas: ba, sistemas: da.hidro.sistemas, materiais: da.materiais, familias: _.familias.slice(), filtros: da.hidro.filtros,
prancha: da.prancha, pranchas: da.hidro.pranchas, modelosVista: da.hidro.modelosVista, parametrosProjeto: da.hidro.parametrosProjeto, preservados: [],
naoToca: ["uso", "valores (porte)", "populacao", "alim (alimentação)", "rec (recalque)"], decisoes: k(_.decisoes), avisos: k(da.hidro.avisos) };
}
function W() {
return z.map(function (Z) { return { id: Z.id, nome: Z.nome, descricao: Z.descricao, prefixo: Z.prefixo, sistemas: Z.sistemas.slice(), familias: Z.familias.length, completo: !!Z.completo }; });
}
function X(Z, _) {
_ = _ || {};
var $ = v(Z), aa = [];
if (!$ && A(Z)) {
var ba = A(Z), ca = f(), da = C();
ba.familias.forEach(function (la) { if (!Q(la)) aa.push("família inexistente: " + la); });
ba.sistemas.forEach(function (la) { if (!ca || !ca.SISTEMAS[la]) aa.push("sistema desconhecido no biminst: " + la); });
if (da) ba.modelos.forEach(function (la) { if (!da.modelo(la)) aa.push("modelo de vista inexistente no padrão: " + la); });
return aa;
}
if (!$) return ["template \"" + i(Z) + "\" não existe"];
var ea = f(), fa = _.HidNormas || a.HidNormas || null;
$.familias.concat($.clim.familias).forEach(function (la) {
if (!Q(la)) aa.push("família inexistente: " + la);
});
K($).forEach(function (la) {
if (!ea || !ea.SISTEMAS[la.id]) aa.push("sistema desconhecido no biminst: " + la.id);
else if (!l(ea.SISTEMAS[la.id].materiais, la.material)) aa.push("material " + la.material + " fora da lista do sistema " + la.id);
else if (!ea.MATERIAIS[la.material]) aa.push("material desconhecido no biminst: " + la.material);
});
if (fa) {
var ga = []; try { ga = j(fa.linhas("programa.consumo_per_capita")); } catch (la) {}
if (!ga.some(function (la) { return la.uso === $.uso; })) aa.push("uso \"" + $.uso + "\" sem linha em programa.consumo_per_capita do HidNormas");
var ha = []; try { ha = j(fa.linhas("in.it01.classificacao_ocupacao")); } catch (la) {}
if (!ha.some(function (la) { return la.divisao === $.ocup; })) aa.push("divisão de ocupação \"" + $.ocup + "\" fora de in.it01.classificacao_ocupacao");
var ia = fa.chaves ? fa.chaves() : [], ja = O($);
["programa", "agua_fria", "esgoto", "incendio", "clima"].forEach(function (la) { ja[la].forEach(function (ma) { if (ia.indexOf(ma) < 0) aa.push("chave de norma inexistente no HidNormas: " + ma); }); });
}
var ka = _.ClimCarga || a.ClimCarga;
if (ka && ka.ATIVIDADE_DO_USO) j($.clim.usos).forEach(function (la) { if (!Object.prototype.hasOwnProperty.call(ka.ATIVIDADE_DO_USO, la)) aa.push("uso de ambiente \"" + la + "\" desconhecido no ClimCarga"); });
return aa;
}
var Y = { VERSAO: 2, lista: S, obter: R, paraOptpl: T, aplicar: U, verificar: X, ids: function () { return u.map(function (Z) { return Z.id; }); },
disciplinas: W, idsDisciplinas: function () { return z.map(function (Z) { return Z.id; }); }, PARAM_BASE: w,
ORDEM: m, LAYER: o, NOTAS: r };
a.HidTemplates = Y;
if (typeof module !== "undefined" && module.exports) module.exports = Y;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
