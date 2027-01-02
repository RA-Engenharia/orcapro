/*RA:2bb2a5ef692f06faa86babbf753f7be1:f7668ea92f901c6c8791024959b0c94a*/
(function (a) {
"use strict";
function b(v) { return Object.prototype.toString.call(v) === "[object Array]" ? v : []; }
var c = [
{ id: "completo", nome: "Coordenação", curto: "Coordenação", cor: "#2D6A9C", texto: "#FFFFFF", acento: "#2D6A9C", acentoEscuro: "#3FB5E5", icone: "camadas",
descricao: "Coordenação: tudo à vista e editável, e a fita inteira, com as ferramentas de todas as disciplinas." },
{ id: "civil", nome: "Arquitetura & Civil", curto: "Arquitetura", cor: "#447A16", texto: "#FFFFFF", acento: "#4E8C1A", acentoEscuro: "#8FD14F", icone: "parede",
descricao: "Parede, piso, forro, telhado, escada, ambiente, porta, janela, alvenaria, acabamentos e terreno." },
{ id: "estrutura", nome: "Estrutura", curto: "Estrutura", cor: "#5F7288", texto: "#FFFFFF", acento: "#5F7288", acentoEscuro: "#9FB0C4", icone: "estrutura",
descricao: "Concreto, fundação, armação e fôrma: pilar, viga, laje, sapata, bloco e estaca." },
{ id: "hidraulica", nome: "Hidráulica & Sanitária", curto: "Hidrossanitário", cor: "#1474C4", texto: "#FFFFFF", acento: "#1474C4", acentoEscuro: "#3FA9F5", icone: "tubo",
descricao: "Tubos, conexões, registros, louças, ralos e caixas — água fria, quente, esgoto e pluvial." },
{ id: "eletrica", nome: "Elétrica & Dados", curto: "Elétrica", cor: "#D99A00", texto: "#15181D", acento: "#B07600", acentoEscuro: "#FFC93C", icone: "raio",
descricao: "Eletrodutos, eletrocalhas, tomadas, interruptores, quadros, luminárias e cabos." },
{ id: "metalica", nome: "Metálica & Mecânica", curto: "Metálica", cor: "#A8521F", texto: "#FFFFFF", acento: "#B25A2B", acentoEscuro: "#E08A5B", icone: "perfil",
descricao: "Perfis de aço, chapas, ligações, galpões, peças mecânicas e o içamento." },
{ id: "marcenaria", nome: "Carpintaria & Marcenaria", curto: "Carpintaria", cor: "#8A5A2E", texto: "#FFFFFF", acento: "#8A5A2E", acentoEscuro: "#C79A6B", icone: "madeira",
descricao: "Estrutura de madeira, móveis em chapa e plano de corte." },
{ id: "marmoraria", nome: "Marmoraria", curto: "Marmoraria", cor: "#6E5F52", texto: "#FFFFFF", acento: "#6E5F52", acentoEscuro: "#B8A89A", icone: "bancada",
descricao: "Parede, bancada de pedra com cuba e torneira, executivo, plano de chapa, tabela de preços, orçamento e proposta." },
{ id: "infra", nome: "Infraestrutura & Urbanismo", curto: "Infraestrutura", cor: "#6B4FC4", texto: "#FFFFFF", acento: "#6B4FC4", acentoEscuro: "#B79CFF", icone: "via",
descricao: "Terreno, terraplenagem e implantação: topografia, curvas de nível, plataformas, divisas e entorno." }
];
var d = "comum";
var e = { arquitetura: "arq", cobertura: "arq", alvenaria: "arq", acabamentos: "arq", marmoraria: "arq", estrutura: "est", metalica: "met", icamento: "met",
instalacoes: "hid", eletrica: "ele", marcenaria: "mad", "massa-terreno": "inf", infraestrutura: "inf" };
var f = { arquitetura: "arq", piso: "arq", cd: "arq", forro: "arq", estrutural: "est", metalica: "met", madeira: "mad", hidro: "hid", eletrica: "ele", clima: "cli" };
var g = { arquitetura: "arq", estrutural: "est", hidraulica: "hid", eletrica: "ele", mecanica: "cli" };
var h = "completo";
var i = "marmoraria";
var j = {};
["novo-projeto", "abrir-opbim", "salvar-opbim", "salvar-modelo", "arquivo-obra", "niveis",
"mover-preciso", "copiar", "espelhar", "girar", "alinhar", "deslocamento", "aparar-canto",
"medir", "area", "limpar-medidas", "snap", "cotar-selecao", "cotar-vista", "cotas-automaticas", "p7-cota-alinhada", "cota-continua", "p7-cota-linear", "p7-texto",
"planta-2d", "home", "zoom-janela", "zoom-anterior", "orbita", "ortogonal", "estilo", "materiais", "vistas", "lado-a-lado", "tamanho-ui", "atalhos"].forEach(function (v) { j[v] = 1; });
function k() { try { var v = a.MarmModulo; return !!(v && v.soMarmoraria && v.soMarmoraria()); } catch (w) { return false; } }
var l = {};
function m(v, w) { w.forEach(function (x) { l[x] = v === d ? d : b(v).length ? v.slice() : [v]; }); }
m(d, [
"novo-projeto", "abrir-opbim", "abrir-ifc", "arquivo-obra", "exemplo", "importar-outros", "gerar-volumetria", "p3d",
"salvar-opbim", "salvar-modelo", "exportar-ifc", "exportar-ifc4", "exportar-revit", "enviar-sketchup", "modelos", "remover-modelos",
"niveis", "nivel-atual", "plano-trabalho", "editar-tipo", "combinar", "componente", "acervo", "eixo",
"mover-preciso", "copiar", "espelhar", "girar", "matriz", "snaps-editor", "alinhar", "deslocamento",
"aparar-canto", "aparar-varios", "dividir-elemento", "fixar", "desafixar", "criar-similar", "escala", "elevar",
"converter-ifc",
"demolir", "criar-grupo", "colar-niveis", "editar-grupo", "desagrupar",
"fases", "filtro-fase", "opcoes-projeto", "selecionar-id", "localizar-substituir", "advertencias", "limpar-nao-usados", "vista-inicial", "unidades-projeto", "fx-mao",
"extrusao", "revolucao", "varredura", "unir", "subtrair", "empurrar",
"medir", "area", "angulo", "snap", "limpar-medidas", "cotas-auto", "anotacao", "foto", "pranchas",
"cotar-selecao", "cotar-vista", "cotas-automaticas", "cota-coordenada", "cota-furacao", "cotas-padrao",
"identificar-categoria", "identificar-todos",
"p7-cota-alinhada", "cota-continua", "p7-cota-linear", "p7-cota-angular", "p7-cota-radial", "p7-cota-diametro", "p7-cota-arco",
"p7-cota-elevacao", "p7-cota-inclinacao", "p7-tipos", "p7-texto", "p7-simbolo", "p7-nota-chave",
"p7-linha-detalhe", "p7-regiao", "p7-mascara", "p7-componente", "p7-legenda", "p7-nuvem", "p7-revisoes",
"planta-2d", "corte-2d", "corte-tecnico", "clash", "conferir-ids", "planta", "corte", "quatro-d", "tarefas4d", "curva-s", "seis-d",
"qto", "insumos-modelo", "quant-ilustrado", "peso-total", "orc-vivo", "orc-modelo", "eap", "rastrear", "req-bim",
"equipamentos",
"home", "zoom-janela", "zoom-anterior", "orbita", "voo", "nav-mouse", "pessoa", "mesa", "imersivo", "ultra", "atalhos",
"visibilidade", "pavimentos", "disciplinas", "sistemas", "conjuntos", "estilo", "materiais", "caixa-corte", "ortogonal", "ceu", "grade", "contorno-linhas", "foco-categorias", "cotas-ocultar",
"nova-vista", "lado-a-lado", "vistas", "max-3d", "janela-3d", "paineis", "tamanho-ui", "pele-revit",
"render-ia", "acabamento-ia", "galeria-ia", "render-fisico", "cena", "unreal", "apresentar-reforma",
"vista-ocultos", "vista-recortar", "vista-regiao", "elevacao-vista", "elevacao-interior", "planta-forro", "planta-estrutural", "planta-nova", "chamada-detalhe", "detalhe-area", "vista-desenho", "duplicar-vista",
"visual-pronto", "modelos-vista", "vg-vista", "estilos-objeto", "cores-categoria", "cores-categoria-paleta", "navegador-org", "tabela-quantidades", "levantamento-material",
"nova-folha", "posicionar-vista", "revisoes-folha", "lista-folhas", "lista-vistas", "exportar-dxf", "exportar-dwg", "pdf-lote", "plotar", "pdf-folha",
"construir-demolir", "tabela-demolicao", "tabela-cobertura", "tabela-construcao", "tabela-esquadrias",
"travar-vista", "salvar-vista-3d", "duplicar-folha", "excluir-folha",
"gerar-pranchas",
"prancha-viva",
"explodir", "explodir-geral", "explodir-paineis", "explodir-niveis", "explodir-coberturas", "explodir-montar", "cotas-vivas",
"familias-param", "editor-familia", "familia-ia", "familias", "templates", "materiais-proj", "reuniao", "compartilhar"
]);
var n = [
"componentes", "gerar-ambientes", "editar-contorno", "apoiar", "chamada-circular", "padrao-cotas-projeto",
"p7-nivel-cota", "p7-estilos-linha", "p7-padroes-linha", "gerenc-estilos-linha", "gerenc-padroes-linha",
"folha-linha", "folha-retangulo", "folha-circulo", "folha-imagem", "folha-norte", "folha-escala", "folha-nuvem", "folha-polilinha", "folha-arco", "folha-elipse", "folha-poligono", "folha-seta", "folha-hachura", "folha-cota-linear", "folha-cota-alinhada", "folha-cota-cadeia", "folha-chamada", "folha-tabela", "folha-tab-tubos", "folha-tab-conexoes", "folha-tab-acessorios", "folha-tab-modelo", "folha-biblioteca", "folha-salvar-bloco", "folha-legenda", "folha-notas", "folha-formato", "folha-png", "folha-renumerar", "folha-ed-vistas-x", "folha-ed-vistas-y", "folha-ed-girar", "folha-ed-espelhar", "folha-ed-repetir", "folha-ed-alinhar", "folha-ed-distribuir", "folha-ed-agrupar", "folha-ed-desagrupar", "folha-ed-travar", "folha-ed-soltar", "folha-ed-frente", "folha-ed-tras",
"exportar-cad", "ifc-instalacoes", "ifc-instalacoes-hid", "qib-importar", "carimbo-carregar",
"ajustar-paredes", "ajustar-tudo-paredes", "rodape", "rodape-acab", "telhado-auto", "telhado-ambientes", "telhado-param", "hid-detalhe", "hid-vista-calculo",
"alv-ver", "alv-ferro-sel", "alv-ferro-sempre", "alv-ferro-nunca", "alv-blocos-estilo", "alv-blocos-sempre", "alv-blocos-nunca",
"mad-cob", "mad-cob-calc", "mad-cob-ver", "mad-cob-ap-auto", "mad-cob-ap-laje", "mad-cob-ap-paredes", "mad-cob-ap-pilares",
"mad-cob-fech-fechado", "mad-cob-fech-aberto", "mad-cob-tes-auto", "mad-cob-tes-pratt", "mad-cob-tes-howe", "mad-cob-tes-fink", "mad-cob-aparente", "mad-cob-oculta",
"mad-cob-saidas", "mad-cob-modulo", "mad-cob-migrar", "mad-cob-manter", "mad-cob-limpar"
];
m(d, n);
m("civil", [
"parede", "porta", "janela", "cobertura", "tipos-parede", "modelar-ia", "forro", "esc-auto", "esc-folhas", "escada", "escada-u", "rampa",
"telhado-borda", "telhado-unir", "juntas-parede", "fechar-cantos",
"ambiente", "separador-ambiente", "identificador-ambiente", "esquema-cores", "ambientes-3d",
"familia-bloco", "modular", "junta", "paginar-alvenaria", "elevacoes", "alvenaria-assentada", "blocok", "conferir-modulacao", "peso-alvenaria",
"parede-cebola", "presets-acabamento", "aplicar-ambiente", "paginar-piso", "paginar-parede", "pranchas-paginacao",
"revestimentos", "pintar-face", "dividir-face", "remover-pintura"
]);
m(["civil", "infra"], [
"p11-topo", "p11-dxf", "p11-csv", "p11-subregiao", "p11-rotular", "p11-plataforma", "p11-divisa", "p11-norte", "p11-comp", "vaga-estacionamento", "p11-entorno", "p11-entorno-ver", "p11-entorno-remover",
"inf-via-secao", "inf-via-corredor", "inf-via-intersecao", "inf-via-eixo-ver", "inf-via-familias",
"p11-eixo", "inf-greide", "inf-curvas", "inf-notas", "inf-prancha",
"p11-cerca", "p11-cerca-divisa", "p11-cercas"
]);
m("infra", ["inf-sup-abrir", "inf-sup-calor", "inf-sup-xml"]);
m("infra", ["inf-mapa-abrir", "inf-entorno-abrir"]);
m("infra", ["inf-agua-abrir"]);
m("infra", ["inf-quim-abrir"]);
m("infra", ["inf-rede-abrir"]);
m("infra", ["inf-esgoto-abrir"]);
m("infra", ["inf-dren-abrir"]);
m("infra", ["inf-pav-abrir"]);
m("infra", ["inf-tanque-abrir"]);
m("infra", ["inf-lote-abrir"]);
m("infra", ["inf-bueiro-abrir"]);
m("infra", ["inf-ilum-abrir"]);
m("infra", ["inf-sinal-abrir"]);
m("infra", ["inf-cont-abrir", "cont-muro", "cont-cortina", "cont-tirante", "cont-grampeado", "cont-rebaixo"]);
m("infra", ["inf-ponte-abrir"]);
m("infra", ["terra-equip", "terra-aterro", "barragem-terra", "ferrovia-via", "tunel-ferradura"]);
m(["civil", "estrutura"], ["piso", "editor", "graute", "alv-estrutural", "alv-pecas", "alv-vergas", "alv-cinta", "alv-arrimo", "alv-caderno", "alternar-uniao", "unir-geometria", "desunir-geometria"]);
m(["civil", "estrutura", "marcenaria"], ["wf-quadro", "wf-aplicar", "wf-memorial", "wf-pranchas", "wf-pranchas-dxf"]);
m(["civil", "estrutura"], ["sf-parede"]);
m("civil", ["esq-auto", "esq-auto-sel", "esq-auto-todos", "esq-auto-acess", "esq-auditar", "esq-criterios"]);
m("civil", ["mob-auto", "mob-auto-sel", "mob-auto-todos", "mob-auto-refazer", "mob-auto-acess", "mob-opcoes", "mob-auditar"]);
m(["civil", "estrutura", "marcenaria", "metalica"], ["cob-estrutura", "cob-estr-auto", "cob-estr-aco", "cob-estr-madeira", "cob-estr-verificar",
"cob-forro-estrutura", "telhado-modelo", "tel-mod-auto", "tel-mod-mad-tesoura", "tel-mod-mad-terca", "tel-mod-mad-terca-direta",
"tel-mod-mad-onduline", "tel-mod-mad-shingle", "tel-mod-aco-trapezoidal", "tel-mod-aco-sanduiche", "tel-mod-nenhum",
"tel-mod-aco-viga", "tel-mod-mad-tesoura-terca"]);
m("civil", ["cob-telha", "cob-platibanda", "cob-sanca", "cob-quant"]);
m(["civil", "hidraulica"], ["cob-calha", "cob-calha-calc", "cob-pluvial", "cob-descida"]);
m(["civil", "hidraulica", "marcenaria", i], ["marm-banho", "marm-cozinha", "marm-executivo"]);
m(["civil", i], ["marm-ambiente", "marm-precos", "marm-orcamento"]);
m(["civil", i], ["parede"]);
m(["civil", "eletrica"], ["cob-luminarias"]);
m(["civil", "metalica"], ["guarda-corpo"]);
m(["civil", "estrutura", "hidraulica", "eletrica"], ["furo-laje", "abertura-parede"]);
m("estrutura", ["fundacao", "estrutural", "sondagem"]);
m("estrutura", ["fund-sapata", "fund-bloco", "fund-corrida", "fund-baldrame", "fund-tubulao", "fund-radier", "fund-recalque", "fund-estaca", "nativ-armaduras", "conc-puncao", "conc-escada", "conc-reservatorio", "conc-gamaz", "conc-consolo", "conc-ferros", "conc-protendido"]);
m(["civil", "estrutura"], ["ver-armadura"]);
m("estrutura", ["conc-prelancar", "conc-pre-auto", "conc-pre-macica", "conc-pre-trelicada", "conc-pre-refazer", "conc-auditar", "conc-quant", "conc-ifc", "conc-criterios"]);
m(["estrutura", "metalica", "marcenaria"], ["pilar", "viga"]);
m(["estrutura", "marcenaria"], ["trelica"]);
m(["estrutura", "metalica", "marcenaria"], ["detalhe-peca"]);
m("hidraulica", ["tubo", "conexao", "aparelho", "acessorio-tubo", "linha-ref", "hid-perfil", "legenda-mep",
"cota", "cota-iguais", "cota-todas", "cota-numerar", "cota-planilha", "cota-limpar",
"gm-cota-rede",
"hid-etq-todos", "hid-etq-faltam", "hid-etq-arrumar", "hid-etq-seta", "hid-etq-cf",
"hid-ligar-selecao", "hid-apagar-caminho", "hid-religar", "hid-ligar-pontas", "hid-trocar-caixa", "hid-simular-corte", "hid-apagar-tracado", "loucas-presas", "tracar-zero"]);
m(["hidraulica", "eletrica"], ["verificar-sistemas", "desconexoes", "tabela-mep"]);
m("hidraulica", ["exa-auto", "vent-renovacao", "vent-exaustao", "vent-coifa", "vent-dutos", "vent-piso"]);
m("eletrica", ["eletroduto", "ele-perfil", "dispositivo-eletrico", "luminaria-mep", "quadro-eletrico", "eletrocalha"]);
m("eletrica", ["ele-auto", "ele-auto-sel", "ele-auto-todos", "ele-auditar", "ele-criterios"]);
m("eletrica", ["ele-circ", "ele-circ-auditar", "ele-circ-pranchas", "ele-circ-pdf", "ele-circ-dxf", "ele-circ-memorial", "ele-circ-criterios"]);
m("eletrica", ["ele-docs", "ele-projeto", "ele-ramal", "ele-m-caixa", "ele-m-aparelhos", "ele-ilum", "ele-aparelho-ponto", "ele-fiacao"]);
m("eletrica", ["ele-alim", "ele-quadro-alim", "ele-curto", "ele-capacitor", "ele-subestacao", "ele-aterramento", "ele-spda", "ele-spda-risco", "ele-fv", "ele-cab"]);
m(["civil", "hidraulica", "eletrica"], ["proj-legal", "inc-dados", "inc-lancar", "inc-alarme", "inc-folhas", "inc-auditar"]);
m("civil", ["acs-banheiro", "acs-folhas", "acs-auditar"]);
m("metalica", ["peso-pecas", "peso-coletar", "peso-tipo", "peso-relatorio",
"icar-equipamento", "icar-posicao", "icar-pontos", "icar-vento", "icar-simular", "icar-plano"]);
var o = {
civil: ["civil", "arquitetura"], estrutura: ["estrutura"], hidraulica: ["hidraulica", "instalacoes"],
eletrica: ["eletrica", "instalacoes"], metalica: ["metalica", "icamento"], marcenaria: ["marcenaria"], marmoraria: ["arquitetura"], infra: ["massa-terreno"]
};
var p = {
estrutura: { arquitetura: "Modelar" },
hidraulica: { arquitetura: "Modelar", instalacoes: "Hidráulica" },
eletrica: { arquitetura: "Modelar", instalacoes: "Elétrica" },
metalica: { arquitetura: "Modelar" },
marcenaria: { arquitetura: "Modelar" },
marmoraria: { arquitetura: "Marmoraria" },
infra: { "massa-terreno": "Terreno" }
};
var q = "orcapro:bim:disciplina:v1";
var r = {};
function s(v) { for (var w = 0; w < c.length; w++) if (c[w].id === v) return c[w]; return null; }
function t(v) { return !!s(v) && v !== h; }
var u = {
REGISTRO: c,
COMUM: d,
ENXUTA_MARM: j,
PADRAO: h,
MAPA: l,
CHAVE: q,
_atual: null,
_ouvintes: [],
lista: function () { return c.slice(); },
ids: function () { return c.map(function (v) { return v.id; }); },
get: function (v) { return s(v); },
declarar: function (v, w) {
var x = w === d ? d : (typeof w === "string" ? [w] : b(w).slice());
if (x !== d && (!x.length || x.some(function (z) { return !t(z); }))) return 0;
var y = 0;
b(v).forEach(function (z) { if (z) { l[String(z)] = x === d ? d : x.slice(); y++; } });
return y;
},
disciplinasDe: function (v, w) {
if (Object.prototype.hasOwnProperty.call(l, v)) return l[v];
if (w && t(w)) return [w];
return null;
},
mostra: function (v, w, x) {
var y = x || this.atual();
if (y === h || !t(y)) return true;
var z = this.disciplinasDe(v, w);
if (z === null) return true;
if (z === d) return y !== i || !!j[v];
return z.indexOf(y) >= 0;
},
semDisciplina: function (v) {
var w = v || a.BimRibbon, x = [], y = this;
if (!w) return x;
b(w.ABAS).forEach(function (z) {
b(z.paineis).forEach(function (A) {
b(A.comandos).forEach(function (B) {
if (y.disciplinasDe(B.id, z.id) === null) x.push({ id: B.id, aba: z.id });
b(B.itens).forEach(function (C) { if (y.disciplinasDe(C.id, z.id) === null && y.disciplinasDe(B.id, z.id) === null) x.push({ id: C.id, aba: z.id }); });
});
});
});
return x;
},
trancada: function (v) {
if (v !== i && k()) return true;
try {
var w = a.BimPrevia;
if (w && typeof w.disciplina === "function") return !w.disciplina(v);
} catch (x) {}
return false;
},
oculta: function (v) {
try {
var w = a.TesteModulo;
if (!w || !w.soComprados || !w.soComprados() || !w.status().regime) return false;
if (v === h) return this.trancada(h);
var x = w.idDisciplina(v);
return !!x && w.estado(x) === "oculto";
} catch (y) { return false; }
},
_chave: function () {
var v = "";
try { var w = a.Auth, x = w && (w.usuario ? w.usuario() : w._usuario); if (x && (x.email || x.id)) v = ":" + String(x.email || x.id).toLowerCase(); } catch (y) {}
return q + v;
},
_ler: function () {
var v = this._chave();
try { if (a.localStorage) { var w = a.localStorage.getItem(v); return w == null ? null : w; } } catch (x) {}
return Object.prototype.hasOwnProperty.call(r, v) ? r[v] : null;
},
_gravar: function (v) {
var w = this._chave();
r[w] = v;
try { if (a.localStorage) a.localStorage.setItem(w, v); } catch (x) {}
},
atual: function () {
var v = this, w = this._ler();
if (w && s(w) && !this.trancada(w)) return w;
if (!this.trancada(h)) return h;
var x = c.filter(function (y) { return !v.trancada(y.id); })[0];
return x ? x.id : h;
},
escolher: function (v) {
if (!s(v)) return { ok: false, motivo: "Disciplina desconhecida: " + v };
if (this.trancada(v)) return { ok: false, trancada: true, id: v, motivo: v !== i && k() ? "A sua licença é a do módulo Marmoraria: as outras disciplinas fazem parte do NativBIM." : (v === i ? "Disponível no módulo Marmoraria." : "Disponível no NativBIM " + s(v).nome + ".") };
var w = this.atual();
this._gravar(v);
if (w !== v) this._ouvintes.forEach(function (x) { try { x(v, w); } catch (y) {} });
return { ok: true, id: v, mudou: w !== v };
},
aoMudar: function (v) { if (typeof v === "function") this._ouvintes.push(v); },
filtrando: function () { return this.atual() !== h; },
rotuloAba: function (v, w, x) {
var y = a.BimRibbon;
if (v === "instalacoes" && (x || this.atual()) === "eletrica" && y && y.aba && y.aba("eletrica")) return "Sistemas";
var z = p[x || this.atual()];
return (z && z[v]) || w;
},
temNaAba: function (v, w, x, y) {
var z = y || a.BimRibbon, A = this, B = z && z.aba ? z.aba(v) : null;
if (!B) return false;
return b(B.paineis).some(function (C) {
return b(C.comandos).some(function (D) {
if (z.visivel && !z.visivel(D)) return false;
if (!A.mostra(D.id, B.id, w)) return false;
if (!x) return true;
var E = A.disciplinasDe(D.id, B.id);
return E !== null && E !== d && E.indexOf(w) >= 0;
});
});
},
abaInicial: function (v, w) {
var x = w || a.BimRibbon, y = this;
if (!x) return null;
var z = b(x.ABAS).filter(function (G) { return G.id !== "arquivo"; });
function A(G, H) { return y.temNaAba(G.id, v, H, x); }
var B = o[v] || [];
for (var C = 0; C < B.length; C++) {
for (var D = 0; D < z.length; D++) if (z[D].id === B[C] && A(z[D], v !== h)) return z[D].id;
}
if (v !== h) for (var E = 0; E < z.length; E++) if (A(z[E], true)) return z[E].id;
for (var F = 0; F < z.length; F++) if (A(z[F], false)) return z[F].id;
return z.length ? z[0].id : null;
},
PONTO_ABA: e,
pontoAba: function (v) { return e[v] || ""; },
pontoVista: function (v) { return v ? f[v.kit] || (v.tipo === "estrutural" ? "est" : g[v.disciplina] || "") : ""; },
cores: function (v, w) {
var x = s(v || this.atual()) || s(h);
return { id: x.id, cor: x.cor, texto: x.texto, acento: w === "escuro" ? x.acentoEscuro : x.acento };
},
selo: function (v) {
var w = s(v || this.atual()) || s(h);
return { id: w.id, texto: "NativBIM · " + w.nome, cor: w.cor, textoCor: w.texto };
}
};
a.BimDisciplinas = u;
if (typeof module !== "undefined" && module.exports) module.exports = u;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
