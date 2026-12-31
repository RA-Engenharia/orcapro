/*RA:9fb49bc560b18fa9cd3a2a32084d6e36:63478a10b1833f03ee2f53fc7b9bd96d*/
(function (a) {
"use strict";
var b = {};
function c(za) { return String(za == null ? "" : za).trim(); }
function d(za) { var Aa = +za; return isFinite(Aa) ? Aa : 0; }
function e(za) { return Array.isArray(za) ? za : []; }
function f(za) {
return String(za == null ? "" : za)
.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
.replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function g(za) { return f(za).replace(/\r?\n/g, "<br>"); }
function h(za) {
return c(za).split(/\r?\n/).map(function (Aa) { return Aa.trim(); }).filter(Boolean);
}
function i(za) {
var Aa = d(za);
return "R$ " + Aa.toFixed(2).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}
function j(za) { return d(za).toFixed(2).replace(".", ","); }
function k(za) { return d(za).toFixed(4).replace(/\.?0+$/, "").replace(".", ","); }
function l(za) {
var Aa = c(za);
return /^\d{4}-\d{2}-\d{2}/.test(Aa) ? Aa.slice(8, 10) + "/" + Aa.slice(5, 7) + "/" + Aa.slice(0, 4) : Aa;
}
b.BLOCOS = [
{
tipo: "capa",
nome: "Capa",
resumo: "Foto ocupando a página inteira, com o título por cima.",
imagens: 1,
campos: [
{ id: "titulo", nome: "Título", dica: "PROPOSTA", padrao: "PROPOSTA" },
{ id: "subtitulo", nome: "Segunda linha do título", dica: "PROJETO", padrao: "PROJETO" },
{ id: "chamada", nome: "Linha de apoio", dica: "Exclusivo em madeira | Sua Empresa" },
{ id: "mostrarCliente", nome: "Escrever o nome do cliente na capa", tipo: "sim_nao", padrao: true },
{ id: "mostrarNumero", nome: "Escrever o número e a data da proposta na capa", tipo: "sim_nao", padrao: false },
{ id: "mostrarLogo", nome: "Logo da empresa na capa", tipo: "sim_nao", padrao: true }
]
},
{
tipo: "sobre",
nome: "Quem somos",
resumo: "Foto de fundo, título vazado e um parágrafo de apresentação.",
imagens: 1,
campos: [
{ id: "titulo", nome: "Título", padrao: "QUEM SOMOS" },
{ id: "texto", nome: "Texto", tipo: "multi", dica: "Duas a quatro linhas. Quem é a empresa e o que ela entrega." },
{ id: "mostrarLogo", nome: "Logo no topo", tipo: "sim_nao", padrao: true }
]
},
{
tipo: "servicos",
nome: "O que fazemos",
resumo: "Título, uma frase de abertura e os serviços em cartões (título | descrição).",
imagens: 0,
campos: [
{ id: "titulo", nome: "Título", padrao: "O QUE FAZEMOS" },
{ id: "abertura", nome: "Frase de abertura", tipo: "multi", dica: "Uma ou duas linhas sobre como a empresa trabalha." },
{ id: "itens", nome: "Serviços", tipo: "multi", dica: "Uma linha por serviço: Título | descrição curta" },
{ id: "fechamento", nome: "Frase de fechamento", tipo: "multi" }
]
},
{
tipo: "imagens",
nome: "Galeria do projeto",
resumo: "Título e até três imagens empilhadas — desenho, render, referência.",
imagens: 3,
campos: [
{ id: "titulo", nome: "Título", padrao: "O que inclui no projeto" },
{ id: "cap1", nome: "Legenda da 1ª imagem", dica: "Ex.: Residência em Uberlândia — 320 m² — 2025" },
{ id: "cap2", nome: "Legenda da 2ª imagem" },
{ id: "cap3", nome: "Legenda da 3ª imagem" },
{ id: "legenda", nome: "Legenda abaixo das imagens", tipo: "multi" }
]
},
{
tipo: "texto",
nome: "Escopo em texto",
resumo: "Parágrafo de abertura, lista de itens e um bloco de observação.",
imagens: 0,
campos: [
{ id: "titulo", nome: "Título", padrao: "O que inclui no projeto" },
{ id: "abertura", nome: "Parágrafo de abertura", tipo: "multi" },
{ id: "rotuloLista", nome: "Frase antes da lista", padrao: "O escopo contempla:" },
{ id: "itens", nome: "Itens do escopo", tipo: "multi", dica: "Uma linha por item." },
{ id: "obsTitulo", nome: "Rótulo da observação", padrao: "Observação:" },
{ id: "observacao", nome: "Observação", tipo: "multi", dica: "O que NÃO está incluso costuma ir aqui — é o que evita discussão depois." },
{ id: "usarComercial", nome: "Com os campos acima vazios, usar o Incluso / Não incluso do orçamento", tipo: "sim_nao", padrao: false }
]
},
{
tipo: "investimento",
nome: "Investimento",
resumo: "A tabela de preços da proposta, o total e a forma de pagamento.",
imagens: 0,
campos: [
{ id: "titulo", nome: "Título", padrao: "INVESTIMENTO" },
{ id: "colTrabalho", nome: "Nome da 1ª coluna", padrao: "Trabalho a executar" },
{ id: "colValor", nome: "Nome da 2ª coluna", padrao: "Investimento" },
{ id: "tituloPagamento", nome: "Título da forma de pagamento", padrao: "FORMA DE PAGAMENTO" },
{ id: "detalhar", nome: "Separar madeira e mão de obra em blocos", tipo: "sim_nao", padrao: false },
{ id: "nivel", nome: "O que a tabela mostra", tipo: "lista", padrao: "", opcoes: [
["", "Cada item com o seu valor"],
["resumido", "Só o valor de cada etapa (resumido)"],
["analitico", "Analítico: quantidade, unidade, unitário e total de cada item"],
["composicoes", "Composições abertas: cada item com os seus insumos, coeficientes e preços"]] },
{ id: "mostrarPeso", nome: "Coluna com o peso (%) de cada etapa no total — só no resumido", tipo: "sim_nao", padrao: false },
{ id: "nota", nome: "Nota abaixo da tabela", tipo: "multi", dica: "Ex.: Valores válidos para pagamento conforme as condições desta proposta." },
{ id: "tituloOpcionais", nome: "Título do bloco de adicionais", padrao: "ADICIONAIS OPCIONAIS" },
{ id: "textoOpcionais", nome: "Frase acima dos adicionais", tipo: "multi",
padrao: "Serviços que não estão no valor acima. Se quiser incluir algum, é só avisar antes do início." },
{ id: "ocultarPagamento", nome: "Não escrever a forma de pagamento nesta página", tipo: "sim_nao", padrao: false }
]
},
{
tipo: "cronograma",
nome: "Cronograma",
resumo: "As etapas distribuídas nos meses, com barras — o prazo que o cliente sempre pergunta.",
imagens: 0,
campos: [
{ id: "titulo", nome: "Título", padrao: "CRONOGRAMA" },
{ id: "abertura", nome: "Frase de abertura", tipo: "multi",
dica: "Ex.: A distribuição abaixo é uma previsão; o cronograma detalhado é fechado na reunião de início." },
{ id: "modo", nome: "Como mostrar", tipo: "lista", padrao: "", opcoes: [
["", "Resumido: cada etapa por período, com barras"],
["completo", "Completo: prazo em dias úteis, início e término por etapa, desembolso por mês"],
["gantt", "Gantt do sistema: o mesmo desenho da tela do cronograma (etapas, subetapas, meses e semanas)"]] },
{ id: "ganttDetalhe", nome: "No Gantt, até que nível", tipo: "lista", padrao: "subetapa", opcoes: [
["subetapa", "Etapas e subetapas"],
["etapa", "Só as etapas"]] },
{ id: "ganttSetas", nome: "No Gantt, mostrar setas de dependência, folgas e caminho crítico", tipo: "sim_nao", padrao: false },
{ id: "mostrarDesembolso", nome: "No completo ou no Gantt, incluir a tabela de desembolso por mês", tipo: "sim_nao", padrao: true },
{ id: "mostrarPremissas", nome: "No completo ou no Gantt, incluir as premissas de prazo a cargo do contratante", tipo: "sim_nao", padrao: true },
{ id: "mostrarValores", nome: "Mostrar o valor previsto em cada mês", tipo: "sim_nao", padrao: false },
{ id: "periodos", nome: "Quantos períodos mostrar (0 = como está no orçamento)", padrao: "0" },
{ id: "rotuloMes", nome: "Como chamar cada coluna", padrao: "Mês",
dica: 'Escreva "Semana" para obra curta — a primeira letra vira o cabeçalho (S1, S2…).' },
{ id: "legenda", nome: "Observação abaixo da tabela", tipo: "multi" }
]
},
{
tipo: "condicoes",
nome: "Condições da entrega",
resumo: "Parágrafos espaçados: garantia, compromisso, prazo, cronograma.",
imagens: 0,
campos: [
{ id: "titulo", nome: "Título", padrao: "CONDIÇÕES DA ENTREGA" },
{ id: "paragrafos", nome: "Parágrafos", tipo: "multi", dica: "Uma linha por parágrafo. Linha vazia vira espaço." },
{ id: "usarPrazo", nome: "Acrescentar o prazo de execução da proposta", tipo: "sim_nao", padrao: true },
{ id: "usarGarantia", nome: "Acrescentar a garantia da proposta", tipo: "sim_nao", padrao: true }
]
},
{
tipo: "encerramento",
nome: "Encerramento",
resumo: "Foto de página inteira, logo grande e a frase de fechamento.",
imagens: 1,
campos: [
{ id: "frase", nome: "Frase de fechamento", tipo: "multi",
dica: "Ex.: Estamos ansiosos para transformar o seu projeto em realidade." },
{ id: "mostrarLogo", nome: "Logo grande no centro", tipo: "sim_nao", padrao: true }
]
},
{
tipo: "contato",
nome: "Contato",
resumo: "Uma foto da equipe e os canais de contato.",
imagens: 1,
campos: [
{ id: "titulo", nome: "Título", padrao: "DÚVIDAS?" },
{ id: "pessoas", nome: "Quem atende", dica: "Nome e nome" },
{ id: "redes", nome: "Rede social", dica: "@suaempresa" },
{ id: "telefone", nome: "Telefone", dica: "47 90000-0000" },
{ id: "site", nome: "Site ou link", dica: "www.suaempresa.com.br" },
{ id: "whatsapp", nome: "WhatsApp (só números, com DDD)", dica: "34999990000" },
{ id: "email", nome: "E-mail", dica: "contato@suaempresa.com.br" },
{ id: "endereco", nome: "Endereço", dica: "Rua, nº — Bairro — Cidade/UF" },
{ id: "usarEmpresa", nome: "Completar com os canais cadastrados em ⚙ Empresa", tipo: "sim_nao", padrao: true },
{ id: "textoZap", nome: "Texto do botão do WhatsApp", padrao: "Falar no WhatsApp" },
{ id: "botaoPlanilha", nome: "Botão para abrir a planilha da proposta (quando o orçamento tiver o link)", tipo: "sim_nao", padrao: true },
{ id: "mostrarFoto", nome: "Mostrar a foto da equipe", tipo: "sim_nao", padrao: true },
{ id: "textoBotao", nome: "Texto do botão da planilha", padrao: "Abrir a planilha desta proposta (Excel)" },
{ id: "molduraCelular", nome: "Mostrar a foto dentro de um celular", tipo: "sim_nao", padrao: true }
]
},
{
tipo: "assinatura",
nome: "Aceite e assinatura",
resumo: "Validade, local e data, e as duas linhas de assinatura.",
imagens: 0,
campos: [
{ id: "titulo", nome: "Título", padrao: "ACEITE DA PROPOSTA" },
{ id: "texto", nome: "Texto do aceite", tipo: "multi",
dica: "Ex.: A assinatura abaixo formaliza a aprovação do escopo e das condições acima." },
{ id: "mostrarValidade", nome: "Escrever a validade da proposta", tipo: "sim_nao", padrao: true },
{ id: "botaoAceite", nome: "Botão “Aceitar pelo WhatsApp” (usa o WhatsApp de ⚙ Empresa)", tipo: "sim_nao", padrao: false },
{ id: "textoAceite", nome: "Texto do botão de aceite", padrao: "Aceitar esta proposta pelo WhatsApp" }
]
},
{
tipo: "capa_classica",
nome: "Capa clássica (sem foto)",
resumo: "Fundo na cor da marca, logo, nome do orçamento e o quadro com cliente, número, data, validade e valor.",
imagens: 0,
campos: [
{ id: "kicker", nome: "Linha acima do título", padrao: "PROPOSTA COMERCIAL" },
{ id: "mostrarLogo", nome: "Logo da empresa no alto", tipo: "sim_nao", padrao: true },
{ id: "mostrarObra", nome: "Escrever o nome da obra abaixo do título", tipo: "sim_nao", padrao: true },
{ id: "mostrarNumero", nome: "Número e data da proposta", tipo: "sim_nao", padrao: true },
{ id: "mostrarValidade", nome: "Validade da proposta", tipo: "sim_nao", padrao: true },
{ id: "mostrarValor", nome: "Valor total na capa", tipo: "sim_nao", padrao: true },
{ id: "mostrarEmpresa", nome: "Empresa, CNPJ e endereço no pé da capa", tipo: "sim_nao", padrao: true }
]
},
{
tipo: "apresentacao",
nome: "Apresentação",
resumo: "Parágrafo de apresentação da empresa e a frase sobre a base de preços usada no orçamento.",
imagens: 0,
campos: [
{ id: "titulo", nome: "Título", padrao: "Apresentação" },
{ id: "texto", nome: "Texto de apresentação", tipo: "multi",
dica: "Vazio = o texto de apresentação do orçamento (⚙ Dados) ou, sem ele, o parágrafo padrão com o nome da empresa." },
{ id: "fonteDePrecos", nome: "Frase sobre a base de preços (SINAPI, SICRO…)", tipo: "lista", padrao: "padrao", opcoes: [
["padrao", "Citar a base de preços do orçamento, como o documento padrão faz"],
["ocultar", "Não citar a base de preços"],
["proprio", "Escrever um texto no lugar"]] },
{ id: "textoFonte", nome: "Texto no lugar da frase da base de preços", tipo: "multi",
dica: "Ex.: Os preços foram compostos a partir de cotações e da nossa base própria de custos." },
{ id: "mostrarBdi", nome: "Dizer o percentual de BDI incluído nos preços", tipo: "sim_nao", padrao: false }
]
},
{
tipo: "escopo_etapas",
nome: "Entendimento do escopo",
resumo: "As etapas do orçamento em lista — o que o cliente está contratando — com os adicionais opcionais à parte.",
imagens: 0,
campos: [
{ id: "titulo", nome: "Título", padrao: "Entendimento do escopo" },
{ id: "abertura", nome: "Frase antes da lista", tipo: "multi", padrao: "O escopo dos serviços contempla as seguintes etapas:" },
{ id: "mostrarCodigo", nome: "Escrever o código de cada etapa", tipo: "sim_nao", padrao: true },
{ id: "mostrarQtdItens", nome: "Escrever quantos itens cada etapa tem", tipo: "sim_nao", padrao: true },
{ id: "textoOpcionais", nome: "Frase antes dos adicionais opcionais", tipo: "multi",
padrao: "Orçadas à parte, como adicionais opcionais (não incluídas no valor total):" },
{ id: "fechamento", nome: "Frase depois da lista", tipo: "multi" }
]
},
{
tipo: "incluso",
nome: "Incluso / Não incluso",
resumo: "Duas colunas: o que está incluso e o que não está — do orçamento (⚙ Dados) ou escrito aqui.",
imagens: 0,
campos: [
{ id: "titulo", nome: "Título", padrao: "Está incluso / Não está incluso" },
{ id: "tituloIncluso", nome: "Título da coluna do incluso", padrao: "Incluso" },
{ id: "textoIncluso", nome: "Itens inclusos (um por linha)", tipo: "multi", dica: "Vazio = a lista do orçamento (⚙ Dados › Incluso)." },
{ id: "tituloExcluso", nome: "Título da coluna do não incluso", padrao: "Não incluso" },
{ id: "textoExcluso", nome: "Itens não inclusos (um por linha)", tipo: "multi", dica: "Vazio = a lista do orçamento (⚙ Dados › Não incluso)." }
]
},
{
tipo: "premissas",
nome: "Premissas e metodologia",
resumo: "Premissas, metodologia e a linha sobre base de preços, regime e BDI — cada uma pode sair ou ficar.",
imagens: 0,
campos: [
{ id: "titulo", nome: "Título", padrao: "Premissas e metodologia" },
{ id: "rotuloPremissas", nome: "Rótulo das premissas", padrao: "Premissas:" },
{ id: "premissas", nome: "Premissas (uma por linha)", tipo: "multi", dica: "Vazio = as premissas do orçamento (⚙ Dados) ou o texto padrão do sistema." },
{ id: "rotuloMetodologia", nome: "Rótulo da metodologia", padrao: "Metodologia:" },
{ id: "metodologia", nome: "Metodologia (uma por linha)", tipo: "multi", dica: "Vazio = a metodologia do orçamento (⚙ Dados) ou o texto padrão do sistema." },
{ id: "fonteDePrecos", nome: "Linha sobre a base de preços", tipo: "lista", padrao: "padrao", opcoes: [
["padrao", "Citar a base de preços do orçamento (SINAPI, SICRO…)"],
["ocultar", "Não citar"],
["proprio", "Escrever um texto no lugar"]] },
{ id: "textoFonte", nome: "Texto no lugar da linha da base de preços", tipo: "multi" },
{ id: "mostrarRegime", nome: "Dizer o regime (onerado / desonerado)", tipo: "sim_nao", padrao: true },
{ id: "mostrarBdiTcu", nome: "Citar a metodologia de BDI do Acórdão TCU nº 2.622/2013", tipo: "sim_nao", padrao: true }
]
},
{
tipo: "comercial",
nome: "Condições comerciais",
resumo: "Forma de pagamento, prazo de execução, validade e garantia em blocos — cada um pode sair ou ficar.",
imagens: 0,
campos: [
{ id: "titulo", nome: "Título", padrao: "Condições comerciais" },
{ id: "mostrarPagamento", nome: "Forma de pagamento", tipo: "sim_nao", padrao: true },
{ id: "rotuloPagamento", nome: "Rótulo da forma de pagamento", padrao: "Forma de pagamento" },
{ id: "mostrarPrazo", nome: "Prazo de execução", tipo: "sim_nao", padrao: true },
{ id: "rotuloPrazo", nome: "Rótulo do prazo", padrao: "Prazo de execução" },
{ id: "mostrarValidade", nome: "Validade da proposta", tipo: "sim_nao", padrao: true },
{ id: "rotuloValidade", nome: "Rótulo da validade", padrao: "Validade da proposta" },
{ id: "mostrarGarantia", nome: "Garantia", tipo: "sim_nao", padrao: false },
{ id: "rotuloGarantia", nome: "Rótulo da garantia", padrao: "Garantia" },
{ id: "extras", nome: "Outras condições (um bloco por linha, no formato Rótulo | texto)", tipo: "multi",
dica: "Ex.: Reajuste | Preços fixos e irreajustáveis dentro da validade." }
]
},
{
tipo: "responsabilidades",
nome: "Responsabilidades",
resumo: "Duas colunas: o que é da contratada e o que é do contratante — do orçamento ou escrito aqui.",
imagens: 0,
campos: [
{ id: "titulo", nome: "Título", padrao: "Responsabilidades" },
{ id: "tituloContratada", nome: "Título da coluna da contratada", padrao: "Contratada" },
{ id: "textoContratada", nome: "Responsabilidades da contratada (uma por linha)", tipo: "multi", dica: "Vazio = as do orçamento (⚙ Dados) ou o texto padrão do sistema." },
{ id: "tituloContratante", nome: "Título da coluna do contratante", padrao: "Contratante" },
{ id: "textoContratante", nome: "Responsabilidades do contratante (uma por linha)", tipo: "multi", dica: "Vazio = as do orçamento (⚙ Dados) ou o texto padrão do sistema." }
]
},
{
tipo: "bdi",
nome: "Composição do BDI",
resumo: "As parcelas do BDI do orçamento (administração, seguro, risco, garantia, despesas financeiras, lucro e impostos) e a fórmula do TCU.",
imagens: 0,
campos: [
{ id: "titulo", nome: "Título", padrao: "Composição do BDI" },
{ id: "abertura", nome: "Frase antes da tabela", tipo: "multi",
padrao: "O BDI aplicado aos preços desta proposta é composto pelas parcelas abaixo, calculadas conforme a metodologia do Acórdão TCU nº 2.622/2013." },
{ id: "mostrarFormula", nome: "Escrever a fórmula do TCU", tipo: "sim_nao", padrao: true },
{ id: "nota", nome: "Nota abaixo da tabela", tipo: "multi", dica: "Ex.: Percentuais incidentes sobre o custo direto." }
]
}
];
function m(za, Aa) {
var Ba = c(Aa), Ca = e(za.opcoes);
for (var Da = 0; Da < Ca.length; Da++) if (c(Ca[Da][0]) === Ba) return Ba;
return c(za.padrao);
}
b.opcaoDe = m;
b.bloco = function (za) {
var Aa = c(za);
for (var Ba = 0; Ba < b.BLOCOS.length; Ba++) if (b.BLOCOS[Ba].tipo === Aa) return b.BLOCOS[Ba];
return null;
};
b.FONTES = [
{
id: "montserrat",
nome: "Montserrat — geométrica, a mais usada em apresentação",
exemplo: "Proposta",
titulo: '"Montserrat", "Century Gothic", "Trebuchet MS", sans-serif',
texto: '"Montserrat", "Century Gothic", "Trebuchet MS", sans-serif',
pesoTitulo: 700
},
{
id: "editorial",
nome: "Editorial — serifada elegante no título, seca no texto",
exemplo: "Proposta",
titulo: '"Playfair Display", Georgia, "Times New Roman", serif',
texto: '"Inter", "Segoe UI", "Helvetica Neue", Arial, sans-serif',
pesoTitulo: 700
},
{
id: "impacto",
nome: "Impacto — condensada alta, para capa que grita",
exemplo: "PROPOSTA",
titulo: '"Bebas Neue", "Oswald", "Arial Narrow", Impact, sans-serif',
texto: '"Inter", "Segoe UI", "Helvetica Neue", Arial, sans-serif',
pesoTitulo: 400
},
{
id: "condensada",
nome: "Condensada — títulos pesados",
exemplo: "PROPOSTA",
titulo: '"Oswald", "Arial Narrow", "Franklin Gothic Medium", sans-serif',
texto: '"Source Sans 3", "Segoe UI", "Helvetica Neue", Arial, sans-serif',
pesoTitulo: 500
},
{
id: "bloco",
nome: "Bloco — título maciço, para marca forte",
exemplo: "PROPOSTA",
titulo: '"Archivo Black", "Arial Black", Impact, sans-serif',
texto: '"Inter", "Segoe UI", "Helvetica Neue", Arial, sans-serif',
pesoTitulo: 400
},
{
id: "classica",
nome: "Clássica — serifada dos dois lados, sóbria",
exemplo: "Proposta",
titulo: '"Playfair Display", Georgia, "Times New Roman", serif',
texto: '"Lora", Georgia, "Times New Roman", serif',
pesoTitulo: 700
},
{
id: "tecnica",
nome: "Técnica — neutra, para documento de engenharia",
exemplo: "Proposta",
titulo: '"IBM Plex Sans", "Segoe UI", Arial, sans-serif',
texto: '"IBM Plex Sans", "Segoe UI", Arial, sans-serif',
pesoTitulo: 600
},
{
id: "geometrica",
nome: "Geométrica — moderna e redonda",
exemplo: "Proposta",
titulo: '"Montserrat", "Century Gothic", "Futura", "Trebuchet MS", sans-serif',
texto: '"Source Sans 3", "Segoe UI", "Helvetica Neue", Arial, sans-serif',
pesoTitulo: 600
},
{
id: "mista",
nome: "Mista — título serifado, texto seco",
exemplo: "Proposta",
titulo: '"Lora", Georgia, "Times New Roman", serif',
texto: '"Inter", "Segoe UI", "Helvetica Neue", Arial, sans-serif',
pesoTitulo: 400
}
];
b.fonte = function (za) {
var Aa = c(za);
for (var Ba = 0; Ba < b.FONTES.length; Ba++) if (b.FONTES[Ba].id === Aa) return b.FONTES[Ba];
return b.FONTES[0];
};
b.TEXTURAS = [
{ id: "", nome: "Cor sólida" },
{ id: "madeira", nome: "Veio de madeira" },
{ id: "linho", nome: "Linho" },
{ id: "papel", nome: "Papel" }
];
function n(za, Aa) {
var Ba = encodeURIComponent(c(Aa) || "#000000");
if (za === "madeira") {
return "background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='420' height='620'%3E%3Cg fill='none' stroke='" + Ba + "' stroke-opacity='.14' stroke-width='2'%3E%3Cellipse cx='210' cy='310' rx='40' ry='90'/%3E%3Cellipse cx='210' cy='310' rx='78' ry='150'/%3E%3Cellipse cx='210' cy='310' rx='120' ry='220'/%3E%3Cellipse cx='210' cy='310' rx='168' ry='300'/%3E%3Cellipse cx='210' cy='310' rx='215' ry='390'/%3E%3Cellipse cx='210' cy='310' rx='268' ry='480'/%3E%3C/g%3E%3C/svg%3E\");background-size:420px 620px";
}
if (za === "linho") {
return "background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='8' height='8'%3E%3Cg stroke='" + Ba + "' stroke-opacity='.10' stroke-width='1'%3E%3Cpath d='M0 0h8M0 4h8'/%3E%3Cpath d='M0 0v8M4 0v8'/%3E%3C/g%3E%3C/svg%3E\");background-size:8px 8px";
}
if (za === "papel") {
return "background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60'%3E%3Cg fill='" + Ba + "' fill-opacity='.05'%3E%3Ccircle cx='7' cy='11' r='1'/%3E%3Ccircle cx='31' cy='4' r='1'/%3E%3Ccircle cx='49' cy='22' r='1'/%3E%3Ccircle cx='19' cy='38' r='1'/%3E%3Ccircle cx='42' cy='51' r='1'/%3E%3Ccircle cx='11' cy='55' r='1'/%3E%3C/g%3E%3C/svg%3E\");background-size:60px 60px";
}
return "";
}
b._texturaCss = n;
b.ALINHAMENTOS = [
{ id: "esquerda", nome: "À esquerda", css: "left" },
{ id: "centro", nome: "Centralizado", css: "center" },
{ id: "direita", nome: "À direita", css: "right" },
{ id: "justificado", nome: "Justificado", css: "justify", soTexto: true }
];
var o = {
alinhaTitulo: "",
alinhaTexto: "",
escalaTitulo: 100,
escalaTexto: 100,
entrelinha: 100,
espacoLetra: 0,
caixaAltaTitulo: false
};
function p(za, Aa) {
var Ba = null;
for (var Ca = 0; Ca < b.ALINHAMENTOS.length; Ca++) {
if (b.ALINHAMENTOS[Ca].id === c(za)) { Ba = b.ALINHAMENTOS[Ca]; break; }
}
if (!Ba) return "";
if (Ba.soTexto && !Aa) return "";
return Ba.css;
}
function q(za, Aa, Ba, Ca) {
var Da = d(za);
if (!Da) return Aa;
return Math.max(Ba, Math.min(Ca, Da));
}
b.REGUAS = [
{ id: "", nome: "Como o modelo desenha" },
{ id: "fina", nome: "Traço fino" },
{ id: "grossa", nome: "Traço grosso" },
{ id: "dupla", nome: "Linha dupla" },
{ id: "tracejada", nome: "Tracejada" },
{ id: "pontilhada", nome: "Pontilhada" },
{ id: "nenhuma", nome: "Sem linha" }
];
b.LARGURAS_REGUA = [
{ id: "", nome: "Como o modelo desenha", css: "" },
{ id: "curta", nome: "Curta", css: "24mm" },
{ id: "media", nome: "Média", css: "60mm" },
{ id: "inteira", nome: "Largura inteira", css: "100%" }
];
b.CORES_ELEMENTO = [
{ id: "", nome: "Como o modelo desenha", css: "" },
{ id: "titulo", nome: "Cor do título", css: "var(--tp-titulo)" },
{ id: "destaque", nome: "Cor de destaque", css: "var(--tp-destaque)" },
{ id: "texto", nome: "Cor do texto", css: "var(--tp-texto)" }
];
b.MARCADORES = [
{ id: "", nome: "Como o modelo desenha", css: "" },
{ id: "ponto", nome: "• Bolinha", css: "'\\2022  '" },
{ id: "traco", nome: "– Travessão", css: "'\\2013  '" },
{ id: "quadrado", nome: "▪ Quadradinho", css: "'\\25AA  '" },
{ id: "check", nome: "✓ Confere", css: "'\\2713  '" },
{ id: "seta", nome: "→ Seta", css: "'\\2192  '" },
{ id: "losango", nome: "◆ Losango", css: "'\\25C6  '" },
{ id: "numero", nome: "1. Numerado", css: "decimal" },
{ id: "nenhum", nome: "Sem marcador", css: "none" }
];
b.FORMAS_DO_BLOCO = {
capa: { regua: false, marcador: false },
sobre: { regua: false, marcador: false },
servicos: { regua: true, marcador: false },
cronograma: { regua: true, marcador: false },
imagens: { regua: true, marcador: false },
texto: { regua: true, marcador: true },
investimento: { regua: false, marcador: false },
condicoes: { regua: true, marcador: false },
encerramento: { regua: false, marcador: false },
contato: { regua: true, marcador: false },
assinatura: { regua: true, marcador: false },
capa_classica: { regua: false, marcador: false },
apresentacao: { regua: true, marcador: false },
escopo_etapas: { regua: true, marcador: true },
incluso: { regua: true, marcador: true },
premissas: { regua: true, marcador: true },
comercial: { regua: true, marcador: false },
responsabilidades: { regua: true, marcador: true },
bdi: { regua: true, marcador: false }
};
b.formasDoBloco = function (za) {
var Aa = b.FORMAS_DO_BLOCO[c(za)];
return Aa ? { regua: Aa.regua, marcador: Aa.marcador }
: { regua: false, marcador: false };
};
function r(za, Aa) {
for (var Ba = 0; Ba < za.length; Ba++) if (za[Ba].id === c(Aa)) return za[Ba];
return null;
}
var s = { regua: "", reguaLargura: "", reguaCor: "", marcador: "" };
function t(za) {
var Aa = za || {};
function Ba(Ca, Da) { return r(Ca, Da) ? c(Da) : ""; }
return {
regua: Ba(b.REGUAS, Aa.regua),
reguaLargura: Ba(b.LARGURAS_REGUA, Aa.reguaLargura),
reguaCor: Ba(b.CORES_ELEMENTO, Aa.reguaCor),
marcador: Ba(b.MARCADORES, Aa.marcador)
};
}
b.formas = t;
function u(za) {
var Aa = [];
if (za.regua === "nenhuma") Aa.push("--tp-rg-disp:none");
else if (za.regua === "fina") { Aa.push("--tp-rg-h:1px"); Aa.push("--tp-rg-borda:none"); }
else if (za.regua === "grossa") { Aa.push("--tp-rg-h:4px"); Aa.push("--tp-rg-borda:none"); }
else if (za.regua === "dupla") { Aa.push("--tp-rg-h:0"); Aa.push("--tp-rg-borda:double"); Aa.push("--tp-rg-bw:4px"); }
else if (za.regua === "tracejada") { Aa.push("--tp-rg-h:0"); Aa.push("--tp-rg-borda:dashed"); Aa.push("--tp-rg-bw:2px"); }
else if (za.regua === "pontilhada") { Aa.push("--tp-rg-h:0"); Aa.push("--tp-rg-borda:dotted"); Aa.push("--tp-rg-bw:2px"); }
var Ba = r(b.LARGURAS_REGUA, za.reguaLargura);
if (Ba && Ba.css) Aa.push("--tp-rg-w:" + Ba.css);
var Ca = r(b.CORES_ELEMENTO, za.reguaCor);
if (Ca && Ca.css) Aa.push("--tp-rg-cor:" + Ca.css);
var Da = r(b.MARCADORES, za.marcador);
if (Da && Da.css) Aa.push("--tp-mk:" + Da.css);
return D(Aa.join(";"));
}
function v(za) {
var Aa = za || {};
return {
alinhaTitulo: c(Aa.alinhaTitulo),
alinhaTexto: c(Aa.alinhaTexto),
escalaTitulo: q(Aa.escalaTitulo, 100, 60, 180),
escalaTexto: q(Aa.escalaTexto, 100, 70, 160),
entrelinha: q(Aa.entrelinha, 100, 80, 200),
espacoLetra: Math.max(-5, Math.min(40, d(Aa.espacoLetra))),
caixaAltaTitulo: !!Aa.caixaAltaTitulo
};
}
b.tipografia = v;
function w(za) {
var Aa = [];
var Ba = p(za.alinhaTitulo, false);
var Ca = p(za.alinhaTexto, true);
if (Ba) Aa.push("--tp-al-tit:" + Ba);
if (Ca) Aa.push("--tp-al-txt:" + Ca);
if (za.escalaTitulo !== 100) Aa.push("--tp-esc-tit:" + (za.escalaTitulo / 100));
if (za.escalaTexto !== 100) Aa.push("--tp-esc-txt:" + (za.escalaTexto / 100));
if (za.entrelinha !== 100) Aa.push("--tp-lh:" + (za.entrelinha / 100));
if (za.espacoLetra) Aa.push("--tp-ls:" + (za.espacoLetra / 100) + "em");
if (za.caixaAltaTitulo) Aa.push("--tp-cx-tit:uppercase");
return Aa.join(";");
}
var x = {
corTitulo: "#1B2A5B",
corTexto: "#2A2A2A",
corFundo: "#FFFFFF",
corDestaque: "#B3202E",
corFundoEscuro: "#5C3A1E",
textura: "",
fonte: "condensada",
formato: "a4",
corDestaque2: "",
ornamento: "",
rodape: "",
fundoInternas: "",
marcaDaguaEmpresa: "",
numerarSecoes: "",
logoEscuro: "",
marcaDagua: ""
};
b.modelo = function (za) {
var Aa = za || {};
var Ba = Aa.estilo || {};
var Ca = {};
for (var Da in x) {
if (Object.prototype.hasOwnProperty.call(x, Da)) {
Ca[Da] = c(Ba[Da]) || x[Da];
}
}
if (Ca.formato !== "vertical") Ca.formato = "a4";
if (Ca.ornamento !== "curvas") Ca.ornamento = "";
if (Ca.rodape !== "contatos" && Ca.rodape !== "nome") Ca.rodape = "";
if (Ca.fundoInternas !== "claro") Ca.fundoInternas = "";
if (Ca.logoEscuro !== "clarear" && Ca.logoEscuro !== "pastilha") Ca.logoEscuro = "";
if (Ca.marcaDagua !== "auto") Ca.marcaDagua = "";
if (Ca.marcaDaguaEmpresa !== "nome") Ca.marcaDaguaEmpresa = "";
if (Ca.numerarSecoes !== "sim") Ca.numerarSecoes = "";
if (!/^#[0-9a-fA-F]{6}$/.test(Ca.corDestaque2)) Ca.corDestaque2 = "";
var Ea = e(Aa.paginas).map(function (Fa, Ga) {
var Ha = b.bloco(Fa && Fa.tipo);
if (!Ha) return null;
var Ia = { id: c(Fa.id) || ("pg" + (Ga + 1)), tipo: Ha.tipo };
Ha.campos.forEach(function (Ja) {
var Ka = Fa[Ja.id];
if (Ja.tipo === "sim_nao") Ia[Ja.id] = (Ka === undefined || Ka === null) ? !!Ja.padrao : !!Ka;
else if (Ja.tipo === "lista") Ia[Ja.id] = m(Ja, Ka);
else Ia[Ja.id] = (Ka === undefined || Ka === null || c(Ka) === "") ? c(Ja.padrao) : c(Ka);
});
Ia.tipografia = v(Fa.tipografia);
Ia.formas = t(Fa.formas);
return Ia;
}).filter(Boolean);
return {
id: c(Aa.id),
nome: c(Aa.nome) || "Modelo sem nome",
descricao: c(Aa.descricao),
paraCliente: c(Aa.paraCliente),
tipoCliente: b.tipoClienteValido(Aa.tipoCliente),
padrao: !!Aa.padrao,
base: c(Aa.base),
estilo: Ca,
logo: b.logoValido(Aa.logo) ? c(Aa.logo) : "",
imagensOrig: (Aa.imagensOrig && typeof Aa.imagensOrig === "object") ? Aa.imagensOrig : {},
paginas: Ea,
imagens: (Aa.imagens && typeof Aa.imagens === "object") ? Aa.imagens : {}
};
};
b.PROPORCOES = {
capa: { a4: 210 / 297, vertical: 120 / 213 },
sobre: { a4: 210 / 297, vertical: 120 / 213 },
encerramento: { a4: 210 / 297, vertical: 120 / 213 },
imagens: { a4: 178 / 52, vertical: 96 / 44 },
contato: { a4: 51.2 / 96, vertical: 51.2 / 96 }
};
b.proporcaoDo = function (za, Aa) {
var Ba = b.PROPORCOES[c(za)];
if (!Ba) return 0;
return (Aa === "vertical") ? Ba.vertical : Ba.a4;
};
b.slots = function (za) {
var Aa = b.modelo(za);
var Ba = [], Ca = 0;
Aa.paginas.forEach(function (Da, Ea) {
var Fa = b.bloco(Da.tipo);
if (!Fa || !Fa.imagens) return;
for (var Ga = 0; Ga < Fa.imagens; Ga++) {
Ca++;
Ba.push({
numero: Ca,
paginaId: Da.id,
paginaIndice: Ea,
paginaTipo: Da.tipo,
paginaNome: Fa.nome,
desenha: !(Da.tipo === "contato" && Da.mostrarFoto === false),
ordemNaPagina: Ga + 1,
rotulo: "Imagem " + Ca,
onde: Fa.nome + (Fa.imagens > 1 ? " · " + (Ga + 1) + "ª" : ""),
proporcao: b.proporcaoDo(Da.tipo, Aa.estilo.formato),
ref: Aa.imagens[String(Ca)] || null,
original: (Aa.imagensOrig || {})[String(Ca)] || null
});
}
});
return Ba;
};
b.remapear = function (za, Aa) {
var Ba = b.slots(za), Ca = b.slots(Aa);
var Da = {};
Ba.forEach(function (Fa) { Da[Fa.paginaId + "#" + Fa.ordemNaPagina] = Fa.ref; });
var Ea = {};
Ca.forEach(function (Fa) {
var Ga = Da[Fa.paginaId + "#" + Fa.ordemNaPagina];
if (Ga) Ea[String(Fa.numero)] = Ga;
});
return Ea;
};
b.validar = function (za) {
var Aa = b.modelo(za);
var Ba = [];
if (!Aa.nome || Aa.nome === "Modelo sem nome") Ba.push("Dê um nome ao modelo — é como ele aparece na hora de gerar a proposta.");
if (!Aa.paginas.length) Ba.push("O modelo precisa de ao menos uma página.");
var Ca = Aa.paginas.filter(function (Da) { return Da.tipo === "investimento"; }).length;
if (!Ca) Ba.push("Falta a página de Investimento — é ela que leva os preços da proposta.");
if (Ca > 1) Ba.push("Há mais de uma página de Investimento. A tabela sairia repetida.");
return Ba;
};
b.avisos = function (za) {
var Aa = b.modelo(za);
var Ba = [];
var Ca = { capa: 1, sobre: 1, encerramento: 1 };
var Da = b.slots(Aa).filter(function (Ha) { return !Ha.ref; });
var Ea = Aa.estilo.ornamento === "curvas";
var Fa = Da.filter(function (Ha) { return Ha.desenha && !(Ea && Ca[Ha.paginaTipo]); });
var Ga = Da.length - Fa.length;
if (Fa.length) {
Ba.push(Fa.length + " imagem(ns) sem foto: " +
Fa.slice(0, 4).map(function (Ha) { return Ha.rotulo + " (" + Ha.onde + ")"; }).join(", ") +
(Fa.length > 4 ? "…" : "") + ". A proposta sai com o espaço em branco.");
}
if (Ga) {
Ba.push(Ga + " página(s) de foto inteira estão sem imagem, mas saem com o fundo da marca e os traços — dá para enviar assim.");
}
Aa.paginas.forEach(function (Ha) {
if (Ha.tipo === "texto" && !h(Ha.itens).length && !c(Ha.abertura)) {
Ba.push('A página "Escopo em texto" está sem conteúdo.');
}
if (Ha.tipo === "condicoes" && !h(Ha.paragrafos).length && !Ha.usarPrazo && !Ha.usarGarantia) {
Ba.push('A página "Condições da entrega" está sem conteúdo.');
}
if ((Ha.tipo === "apresentacao" || Ha.tipo === "premissas") && Ha.fonteDePrecos === "proprio" && !c(Ha.textoFonte)) {
Ba.push('Na página "' + b.bloco(Ha.tipo).nome + '" você escolheu escrever um texto no lugar da base de preços, mas o texto está vazio — nada sai no lugar.');
}
if (Ha.tipo === "comercial" && !Ha.mostrarPagamento && !Ha.mostrarPrazo && !Ha.mostrarValidade && !Ha.mostrarGarantia && !h(Ha.extras).length) {
Ba.push('A página "Condições comerciais" está com tudo desligado.');
}
});
return Ba;
};
b.FABRICA = [
{
id: "tpl-vertical-foto",
nome: "Vertical fotográfico",
descricao: "Formato de celular, foto sangrando na página inteira. Para quem manda a proposta pelo WhatsApp.",
estilo: {
corTitulo: "#1B2A5B", corTexto: "#2A2A2A", corFundo: "#FFFFFF",
corDestaque: "#B3202E", corFundoEscuro: "#5C3A1E",
textura: "madeira", fonte: "condensada", formato: "vertical"
},
paginas: [
{ id: "p1", tipo: "capa", titulo: "PROPOSTA", subtitulo: "PROJETO", chamada: "", mostrarCliente: true, mostrarLogo: true },
{ id: "p2", tipo: "sobre", titulo: "QUEM SOMOS", texto: "", mostrarLogo: true },
{ id: "p3", tipo: "imagens", titulo: "O que inclui no projeto", legenda: "" },
{ id: "p4", tipo: "texto", titulo: "O que inclui no projeto", rotuloLista: "O escopo contempla:", obsTitulo: "Observação:" },
{ id: "p5", tipo: "investimento", titulo: "INVESTIMENTO", colTrabalho: "Trabalho a executar", colValor: "Investimento", tituloPagamento: "FORMA DE PAGAMENTO", detalhar: false },
{ id: "p6", tipo: "condicoes", titulo: "CONDIÇÕES DA ENTREGA", usarPrazo: true, usarGarantia: true },
{ id: "p7", tipo: "encerramento", frase: "", mostrarLogo: true },
{ id: "p8", tipo: "contato", titulo: "DÚVIDAS?", molduraCelular: true }
]
},
{
id: "tpl-a4-classico",
nome: "A4 clássico",
descricao: "Papel de escritório, sóbrio, para imprimir e assinar. Sem foto obrigatória.",
estilo: {
corTitulo: "#14304F", corTexto: "#26262A", corFundo: "#FFFFFF",
corDestaque: "#14304F", corFundoEscuro: "#14304F",
textura: "", fonte: "classica", formato: "a4"
},
paginas: [
{ id: "p1", tipo: "capa", titulo: "PROPOSTA COMERCIAL", subtitulo: "", chamada: "", mostrarCliente: true, mostrarLogo: true },
{ id: "p2", tipo: "texto", titulo: "Escopo dos serviços", rotuloLista: "Está incluso:", obsTitulo: "Não está incluso:" },
{ id: "p3", tipo: "investimento", titulo: "Investimento", colTrabalho: "Descrição", colValor: "Valor", tituloPagamento: "Condições de pagamento", detalhar: true },
{ id: "p4", tipo: "condicoes", titulo: "Condições gerais", usarPrazo: true, usarGarantia: true },
{ id: "p5", tipo: "assinatura", titulo: "ACEITE DA PROPOSTA", mostrarValidade: true }
]
},
{
id: "tpl-a4-visual",
nome: "A4 com projeto",
descricao: "A4 com uma página de imagens do projeto entre o escopo e o preço.",
estilo: {
corTitulo: "#1F3A2E", corTexto: "#26262A", corFundo: "#FFFFFF",
corDestaque: "#A9682F", corFundoEscuro: "#1F3A2E",
textura: "papel", fonte: "mista", formato: "a4"
},
paginas: [
{ id: "p1", tipo: "capa", titulo: "PROPOSTA", subtitulo: "", chamada: "", mostrarCliente: true, mostrarLogo: true },
{ id: "p2", tipo: "sobre", titulo: "Quem somos", texto: "", mostrarLogo: false },
{ id: "p3", tipo: "imagens", titulo: "O projeto", legenda: "" },
{ id: "p4", tipo: "texto", titulo: "Escopo", rotuloLista: "O escopo contempla:", obsTitulo: "Observação:" },
{ id: "p5", tipo: "investimento", titulo: "Investimento", colTrabalho: "Trabalho a executar", colValor: "Valor", tituloPagamento: "Forma de pagamento", detalhar: false },
{ id: "p6", tipo: "condicoes", titulo: "Condições da entrega", usarPrazo: true, usarGarantia: true },
{ id: "p7", tipo: "assinatura", titulo: "Aceite", mostrarValidade: true }
]
},
{
id: "tpl-engenharia-moderno",
nome: "Engenharia moderno",
descricao: "A4 com traços curvos da marca, quem somos, o que fazemos, escopo, investimento e contatos clicáveis no PDF. Sem foto obrigatória.",
estilo: {
corTitulo: "#12395A", corTexto: "#26303A", corFundo: "#FFFFFF",
corDestaque: "#7A6B4E", corDestaque2: "#3F7D22", corFundoEscuro: "#0F2F4A",
textura: "", fonte: "montserrat", formato: "a4",
ornamento: "curvas", rodape: "contatos", fundoInternas: "claro",
logoEscuro: "clarear", marcaDagua: "auto"
},
paginas: [
{ id: "p1", tipo: "capa", titulo: "PROPOSTA", subtitulo: "COMERCIAL", chamada: "Engenharia com precisão, do orçamento à entrega", mostrarCliente: true, mostrarNumero: true, mostrarLogo: true },
{ id: "p2", tipo: "sobre", titulo: "QUEM SOMOS", texto: "Somos uma empresa de engenharia que une planejamento, orçamento e execução. Trabalhamos com responsabilidade técnica, transparência de custos e prazo cumprido.", mostrarLogo: true },
{ id: "p3", tipo: "servicos", titulo: "O QUE FAZEMOS", abertura: "Atendemos do estudo inicial à entrega da obra, com o mesmo time do início ao fim.",
itens: "Orçamentos e planejamento | Planilhas com bases oficiais, BDI e cronograma físico-financeiro.\nExecução de obras | Equipe própria, acompanhamento técnico e medições periódicas.\nProjetos e compatibilização | Projetos executivos e modelagem BIM para evitar retrabalho.\nLaudos e consultoria | Vistorias, laudos técnicos e apoio em licitações.",
fechamento: "" },
{ id: "p4", tipo: "texto", titulo: "Escopo dos serviços", rotuloLista: "Está incluso:", obsTitulo: "Não está incluso:", usarComercial: true },
{ id: "p5", tipo: "investimento", titulo: "INVESTIMENTO", colTrabalho: "Serviço", colValor: "Valor", tituloPagamento: "CONDIÇÕES DE PAGAMENTO", detalhar: true, tipografia: { escalaTitulo: 90, escalaTexto: 90 } },
{ id: "p6", tipo: "cronograma", titulo: "CRONOGRAMA", abertura: "Previsão de execução por etapa. O cronograma detalhado é fechado na reunião de início da obra.", mostrarValores: false },
{ id: "p7", tipo: "condicoes", titulo: "Condições gerais", usarPrazo: true, usarGarantia: true },
{ id: "p8", tipo: "assinatura", titulo: "ACEITE DA PROPOSTA", texto: "A assinatura abaixo formaliza a aprovação do escopo, dos valores e das condições desta proposta.", mostrarValidade: true, botaoAceite: true },
{ id: "p9", tipo: "contato", titulo: "FALE CONOSCO", usarEmpresa: true, botaoPlanilha: true, mostrarFoto: false, molduraCelular: false }
]
},
{
id: "tpl-uma-pagina",
nome: "Uma página",
descricao: "Tudo numa folha só: escopo curto, preço e condições. Para orçamento pequeno e resposta rápida.",
estilo: {
corTitulo: "#26262A", corTexto: "#26262A", corFundo: "#FFFFFF",
corDestaque: "#B3202E", corFundoEscuro: "#26262A",
textura: "", fonte: "geometrica", formato: "a4"
},
paginas: [
{ id: "p1", tipo: "investimento", titulo: "Proposta", colTrabalho: "Trabalho a executar", colValor: "Valor", tituloPagamento: "Forma de pagamento", detalhar: false },
{ id: "p2", tipo: "condicoes", titulo: "Condições", usarPrazo: true, usarGarantia: true }
]
},
{
id: "tpl-padrao-sistema",
nome: "Documento padrão do sistema",
descricao: "O mesmo documento que o botão Gerar proposta sempre fez — capa, apresentação, escopo, incluso/não incluso, premissas, cronograma, resumo financeiro, condições, responsabilidades, garantias e aceite — com cada parte ajustável.",
estilo: {
corTitulo: "#0F2740", corTexto: "#1A2632", corFundo: "#FFFFFF",
corDestaque: "#15803D", corDestaque2: "#2E6F9E", corFundoEscuro: "#143454",
textura: "", fonte: "tecnica", formato: "a4",
ornamento: "", rodape: "nome", fundoInternas: "claro",
logoEscuro: "clarear", marcaDagua: "auto", marcaDaguaEmpresa: "nome", numerarSecoes: "sim"
},
paginas: [
{ id: "p1", tipo: "capa_classica", kicker: "PROPOSTA COMERCIAL", mostrarLogo: true, mostrarObra: true, mostrarNumero: true, mostrarValidade: true, mostrarValor: true, mostrarEmpresa: true },
{ id: "p2", tipo: "apresentacao", titulo: "Apresentação", fonteDePrecos: "padrao", mostrarBdi: false },
{ id: "p3", tipo: "escopo_etapas", titulo: "Entendimento do escopo", mostrarCodigo: true, mostrarQtdItens: true },
{ id: "p4", tipo: "incluso", titulo: "Está incluso / Não está incluso" },
{ id: "p5", tipo: "premissas", titulo: "Premissas e metodologia", fonteDePrecos: "padrao", mostrarRegime: true, mostrarBdiTcu: true },
{ id: "p6", tipo: "cronograma", titulo: "Cronograma de execução", modo: "completo", mostrarDesembolso: true, mostrarPremissas: true, mostrarValores: false },
{ id: "p7", tipo: "investimento", titulo: "Resumo financeiro", colTrabalho: "Descrição", colValor: "Valor", tituloPagamento: "Forma de pagamento",
nivel: "resumido", mostrarPeso: true, detalhar: true, tituloOpcionais: "Adicionais opcionais", textoOpcionais: "Etapas orçadas à parte, não incluídas no valor total acima." },
{ id: "p8", tipo: "comercial", titulo: "Condições comerciais", mostrarPagamento: true, mostrarPrazo: true, mostrarValidade: true, mostrarGarantia: false },
{ id: "p9", tipo: "responsabilidades", titulo: "Responsabilidades" },
{ id: "p10", tipo: "condicoes", titulo: "Garantias", paragrafos: "", usarPrazo: false, usarGarantia: true },
{ id: "p11", tipo: "assinatura", titulo: "Aceite e assinatura", texto: "Declaramos estar de acordo com os termos, valores e condições desta proposta comercial.", mostrarValidade: false, botaoAceite: false }
]
},
{
id: "tpl-tipo-publico",
tipoCliente: "publico",
nome: "Prefeitura / Órgão público — carta-proposta",
descricao: "Carta-proposta para licitação: planilha de preços resumida, BDI com a metodologia do TCU, cronograma físico-financeiro, validade de 60 dias e as declarações padrão.",
estilo: {
corTitulo: "#14304F", corTexto: "#1F2933", corFundo: "#FFFFFF",
corDestaque: "#14304F", corDestaque2: "#2E6F9E", corFundoEscuro: "#14304F",
textura: "", fonte: "classica", formato: "a4",
ornamento: "", rodape: "nome", fundoInternas: "claro",
logoEscuro: "clarear", marcaDagua: "auto", marcaDaguaEmpresa: "nome", numerarSecoes: "sim"
},
paginas: [
{ id: "p1", tipo: "capa_classica", kicker: "CARTA-PROPOSTA", mostrarLogo: true, mostrarObra: true, mostrarNumero: true, mostrarValidade: false, mostrarValor: true, mostrarEmpresa: true },
{ id: "p2", tipo: "apresentacao", titulo: "Carta-proposta",
texto: "Apresentamos a nossa proposta de preços para a execução do objeto descrito nesta carta, nas condições do edital e de seus anexos e nos termos da Lei nº 14.133/2021.",
fonteDePrecos: "padrao", mostrarBdi: true },
{ id: "p3", tipo: "escopo_etapas", titulo: "Objeto e etapas", mostrarCodigo: true, mostrarQtdItens: true },
{ id: "p4", tipo: "investimento", titulo: "Planilha de preços", colTrabalho: "Descrição", colValor: "Valor",
tituloPagamento: "Forma de pagamento", nivel: "resumido", mostrarPeso: true, detalhar: false,
nota: "Preços em reais, com o BDI incluído. A composição do BDI está na página própria; a planilha analítica acompanha o pacote do orçamento." },
{ id: "p5", tipo: "premissas", titulo: "Premissas e metodologia", fonteDePrecos: "padrao", mostrarRegime: true, mostrarBdiTcu: true },
{ id: "p5b", tipo: "bdi", titulo: "Composição do BDI", mostrarFormula: true },
{ id: "p6", tipo: "cronograma", titulo: "Cronograma físico-financeiro", modo: "completo", mostrarDesembolso: true, mostrarPremissas: true, mostrarValores: true },
{ id: "p7", tipo: "comercial", titulo: "Condições da proposta", mostrarPagamento: true, mostrarPrazo: true, mostrarValidade: false, mostrarGarantia: false,
extras: "Validade da proposta | O prazo indicado no edital; se o edital for omisso, 60 (sessenta) dias contados da data de sua apresentação." },
{ id: "p8", tipo: "condicoes", titulo: "Declarações",
paragrafos: "Declaramos que:\nTemos pleno conhecimento do edital e de seus anexos e concordamos com todas as suas condições;\nCumprimos plenamente os requisitos de habilitação exigidos no edital e respondemos pela veracidade das informações prestadas, na forma da lei (art. 63, I, da Lei nº 14.133/2021);\nCumprimos as exigências de reserva de cargos para pessoa com deficiência e para reabilitado da Previdência Social previstas em lei e em outras normas específicas (art. 63, IV, da Lei nº 14.133/2021);\nNão empregamos menor de 18 anos em trabalho noturno, perigoso ou insalubre, nem menor de 16 anos em qualquer trabalho, salvo na condição de aprendiz, a partir de 14 anos (art. 7º, XXXIII, da Constituição Federal; art. 68, VI, da Lei nº 14.133/2021);\nNão existe fato impeditivo à nossa participação ou à nossa habilitação nesta licitação;\nNossa proposta econômica compreende a integralidade dos custos para atendimento dos direitos trabalhistas assegurados na Constituição Federal, nas leis trabalhistas, nas normas infralegais, nas convenções coletivas de trabalho e nos termos de ajustamento de conduta vigentes na data de entrega da proposta (art. 63, § 1º, da Lei nº 14.133/2021), e os preços incluem todos os custos e despesas necessários à execução do objeto.",
usarPrazo: false, usarGarantia: false },
{ id: "p9", tipo: "assinatura", titulo: "Local, data e assinatura", texto: "Assinatura do representante legal da empresa.", mostrarValidade: false, botaoAceite: false }
]
},
{
id: "tpl-tipo-particular",
tipoCliente: "particular",
nome: "Particular — reforma e obra",
descricao: "Para pessoa física: o que será feito e o que não está incluso, o valor por etapa, a forma de pagamento, o prazo e o aceite pelo WhatsApp.",
estilo: {
corTitulo: "#1D3557", corTexto: "#26303B", corFundo: "#FFFFFF",
corDestaque: "#2A7F62", corDestaque2: "#1D3557", corFundoEscuro: "#1D3557",
textura: "", fonte: "mista", formato: "a4",
ornamento: "", rodape: "nome", fundoInternas: "claro",
logoEscuro: "clarear", marcaDagua: "", marcaDaguaEmpresa: "", numerarSecoes: ""
},
paginas: [
{ id: "p1", tipo: "capa_classica", kicker: "PROPOSTA DE REFORMA E OBRA", mostrarLogo: true, mostrarObra: true, mostrarNumero: true, mostrarValidade: true, mostrarValor: true, mostrarEmpresa: true },
{ id: "p2", tipo: "escopo_etapas", titulo: "O que será feito", abertura: "Os serviços desta proposta são:", mostrarCodigo: false, mostrarQtdItens: false },
{ id: "p3", tipo: "incluso", titulo: "O que está incluso e o que não está" },
{ id: "p4", tipo: "investimento", titulo: "Valor", colTrabalho: "Etapa", colValor: "Valor", tituloPagamento: "Forma de pagamento", nivel: "resumido", mostrarPeso: false, detalhar: false },
{ id: "p5", tipo: "comercial", titulo: "Pagamento, prazo e garantia", mostrarPagamento: true, mostrarPrazo: true, mostrarValidade: true, mostrarGarantia: true },
{ id: "p6", tipo: "assinatura", titulo: "Aceite", texto: "Se está de acordo com o escopo, o valor e as condições acima, assine abaixo ou responda pelo WhatsApp.", mostrarValidade: true, botaoAceite: true }
]
},
{
id: "tpl-tipo-empresa",
tipoCliente: "empresa",
nome: "Empresa / Condomínio — medição e contrato",
descricao: "Para pessoa jurídica ou condomínio: escopo por etapa, cronograma, medições mensais, retenção e responsabilidades das partes, para virar contrato.",
estilo: {
corTitulo: "#26323F", corTexto: "#26303A", corFundo: "#FFFFFF",
corDestaque: "#0D6EBD", corDestaque2: "#26323F", corFundoEscuro: "#26323F",
textura: "", fonte: "tecnica", formato: "a4",
ornamento: "", rodape: "nome", fundoInternas: "claro",
logoEscuro: "clarear", marcaDagua: "auto", marcaDaguaEmpresa: "nome", numerarSecoes: "sim"
},
paginas: [
{ id: "p1", tipo: "capa_classica", kicker: "PROPOSTA COMERCIAL", mostrarLogo: true, mostrarObra: true, mostrarNumero: true, mostrarValidade: true, mostrarValor: true, mostrarEmpresa: true },
{ id: "p2", tipo: "apresentacao", titulo: "Apresentação", fonteDePrecos: "padrao", mostrarBdi: false },
{ id: "p3", tipo: "escopo_etapas", titulo: "Escopo por etapa", mostrarCodigo: true, mostrarQtdItens: true },
{ id: "p4", tipo: "incluso", titulo: "Está incluso / Não está incluso" },
{ id: "p5", tipo: "investimento", titulo: "Resumo financeiro", colTrabalho: "Etapa", colValor: "Valor", tituloPagamento: "Forma de pagamento", nivel: "resumido", mostrarPeso: true, detalhar: false },
{ id: "p6", tipo: "cronograma", titulo: "Cronograma e desembolso", modo: "completo", mostrarDesembolso: true, mostrarPremissas: true, mostrarValores: false },
{ id: "p7", tipo: "comercial", titulo: "Medição, pagamento e contrato", mostrarPagamento: true, mostrarPrazo: true, mostrarValidade: true, mostrarGarantia: true,
extras: "Medição | Medições mensais, conforme o avanço físico, com aprovação do contratante antes da emissão da nota fiscal.\nRetenção | Eventual retenção contratual, em percentual a combinar, liberada conforme o contrato.\nContrato | Aceita a proposta, os serviços serão formalizados em contrato de prestação de serviços de engenharia entre as partes." },
{ id: "p8", tipo: "responsabilidades", titulo: "Responsabilidades" },
{ id: "p9", tipo: "assinatura", titulo: "Aceite e assinatura", texto: "A assinatura abaixo formaliza o aceite do escopo, dos valores e das condições desta proposta.", mostrarValidade: true, botaoAceite: false }
]
}
];
b.TIPOS_CLIENTE = [
{ id: "publico", nome: "Prefeitura / Órgão público", desc: "Carta-proposta para licitação" },
{ id: "particular", nome: "Particular", desc: "Pessoa física: reforma e obra" },
{ id: "empresa", nome: "Empresa / Condomínio", desc: "Medição, retenção e contrato" }
];
b.tipoClienteValido = function (za) {
var Aa = String(za == null ? "" : za);
for (var Ba = 0; Ba < b.TIPOS_CLIENTE.length; Ba++) if (b.TIPOS_CLIENTE[Ba].id === Aa) return Aa;
return "";
};
b.deFabrica = function (za) {
var Aa = null;
b.FABRICA.forEach(function (Ca) { if (Ca.id === za) Aa = Ca; });
if (!Aa) return null;
var Ba = b.modelo(JSON.parse(JSON.stringify(Aa)));
Ba.base = Aa.id;
return Ba;
};
function y(za, Aa) {
var Ba = Aa ? za.estilo.corFundoEscuro : za.estilo.corFundo;
var Ca = n(za.estilo.textura, Aa ? "#FFFFFF" : "#000000");
return "background-color:" + Ba + (Ca ? ";" + Ca : "");
}
b.LOGO_RE = /^data:image\/(png|jpe?g|webp|gif);base64,[A-Za-z0-9+/=\s]+$/i;
b.logoValido = function (za) { return b.LOGO_RE.test(c(za)); };
function z(za, Aa) {
if (c(za.logo)) return '<img src="' + f(za.logo) + '" alt="logo">';
return c(Aa.logoHTML) ? Aa.logoHTML : "";
}
function A(za, Aa, Ba) {
var Ca = c(za && (za.dataURI || za.d));
if (!Ca) return '<div class="tp-vazio ' + Aa + '"><span>' + f(Ba || "imagem") + "</span></div>";
return '<img class="' + Aa + '" src="' + f(Ca) + '" alt="' + f(Ba || "") + '">';
}
var B = { capa: ["capa", "capa_classica"], resumo: ["apresentacao"], incluso: ["incluso"], premissas: ["premissas"], fotosReferencia: ["imagens"], condicoesPagamento: ["comercial"] };
var C = ["pagamento", "garantia", "horario", "interferencia", "assembleia", "rateio", "aviso", "visita", "imprevistos", "excluso", "seguranca", "art", "paradas", "medicao"];
b.aplicarSaidas = function (za, Aa, Ba) {
var Ca = [];
if (!za || !Aa || !Aa.ligadas) return { modelo: za, avisos: Ca };
var Da = JSON.parse(JSON.stringify(za)), Ea = Aa.ligadas, Fa = {};
Object.keys(B).forEach(function (Ka) {
if (Ea[Ka] === false) B[Ka].forEach(function (La) { Fa[La] = true; });
});
if (Ea.bdiOculto === true) Fa.bdi = true;
Da.paginas = (Da.paginas || []).filter(function (Ka) { return !Fa[Ka.tipo]; });
Da.paginas.forEach(function (Ka) {
if (Ka.tipo === "condicoes" && Ea.garantias === false) Ka.usarGarantia = false;
if (Ka.tipo === "investimento" && Ea.condicoesPagamento === false) Ka.ocultarPagamento = true;
if (Ea.bdiOculto === true) { if (Ka.mostrarBdi) Ka.mostrarBdi = false; if (Ka.mostrarBdiTcu) Ka.mostrarBdiTcu = false; }
});
var Ga = Aa.textos || {}, Ha = [];
C.forEach(function (Ka) {
var La = c(Ga[Ka]); if (!La) return;
if (Ka === "pagamento" && Ea.condicoesPagamento === false) return;
if (Ka === "garantia" && Ea.garantias === false) return;
var Ma = [], Na = La.replace(/\{([^}]+)\}/g, function (Oa, Pa) { var Qa = Ba && Ba[Pa]; if (Qa == null || Qa === "") { Ma.push(Pa); return Oa; } return String(Qa); });
if (Ma.length) { Ca.push("O texto \"" + Ka + "\" ficou de fora da proposta: falta " + Ma.map(function (Oa) { return "{" + Oa + "}"; }).join(", ") + "."); return; }
Ha.push(Na);
});
if (Ha.length) {
var Ia = Da.paginas.filter(function (Ka) { return Ka.tipo === "condicoes"; })[0];
if (Ia) {
var Ja = h(Ia.paragrafos);
Ha.forEach(function (Ka) { if (Ja.indexOf(Ka) < 0) Ja.push(Ka); });
Ia.paragrafos = Ja.join("\n");
} else Ca.push("Os textos do modelo não entraram: este modelo de proposta não tem a página \"Condições da entrega\".");
}
return { modelo: Da, avisos: Ca };
};
b.html = function (za, Aa) {
var Ba = b.modelo(za);
var Ca = Aa || {};
var Da = b.fonte(Ba.estilo.fonte);
var Ea = b.slots(Ba);
var Fa = Ca.imagens || {};
var Ga = 0;
function Ha($a, ab) {
Ga++;
var bb = Fa[String(Ga)] || (Ea[Ga - 1] && Ea[Ga - 1].ref) || null;
return A(bb, ab, $a);
}
var Ia = Ca.blocos || {};
var Ja = Ca.comercial || {};
var Ka = Ca.empresa || {};
var La = Ca.links || {};
var Ma = z(Ba, Ca);
var Na = (Ba.estilo.marcaDagua === "auto" && Ca.validade && Ca.validade.vencida) ? "VENCIDA" : "";
var Oa = Ba.estilo.formato === "vertical";
var Pa = Ba.estilo.ornamento === "curvas";
var Qa = Ba.estilo.rodape === "contatos";
var Ra = Ba.estilo.fundoInternas === "claro";
function Sa($a) {
var ab = Ga + 1;
var bb = Fa[String(ab)] || (Ea[ab - 1] && Ea[ab - 1].ref) || null;
var cb = !!c(bb && (bb.dataURI || bb.d));
if (!cb && Pa) { Ga++; return '<div class="tp-bg tp-bg-cor"></div>'; }
return Ha($a, "tp-bg");
}
var Ta = Pa ? E("cheia") : "";
var Ua = Pa ? (E("canto") + E("pe")) : "";
var Va = Ca.textos || {};
var Wa = Qa ? S(Ka)
: (Ba.estilo.rodape === "nome" ? Z(c(Va.rodape) || c(Ka.nome)) : "");
var Xa = (Ba.estilo.marcaDaguaEmpresa === "nome")
? (Va.marcaDagua !== undefined ? c(Va.marcaDagua) : c(Ka.nome)) : "";
var Ya = Ba.estilo.numerarSecoes === "sim";
var Za = 0;
var _a = Ba.paginas.map(function ($a) {
var ab = b.bloco($a.tipo);
if (!ab) return "";
var bb = "";
var cb = ($a.tipo === "capa" || $a.tipo === "sobre" || $a.tipo === "encerramento" || $a.tipo === "capa_classica" || $a.tipo === "contato");
var db = ((Ya && !cb) ? (++Za) + ". " : "") + c($a.titulo);
if ($a.tipo === "capa") {
bb = '<div class="tp-full">' + Sa("foto de capa") + '<div class="tp-sombra"></div>' + Ta
+ '<div class="tp-capa-txt">'
+ ($a.mostrarLogo && Ma ? '<div class="tp-logo">' + Ma + "</div>" : "")
+ '<h1 class="tp-h1">' + f(db) + ($a.subtitulo ? '<br><span>' + f($a.subtitulo) + "</span>" : "") + "</h1>"
+ ($a.chamada ? '<p class="tp-chamada">' + f($a.chamada) + "</p>" : "")
+ ($a.mostrarCliente && Ca.cliente ? '<p class="tp-cli">' + f(Ca.cliente) + "</p>" : "")
+ ($a.mostrarNumero && (c(Ca.numero) || c(Ca.data)) ? '<p class="tp-cli tp-num-capa">'
+ (c(Ca.numero) ? "Proposta " + f(Ca.numero) : "") + (c(Ca.numero) && c(Ca.data) ? " · " : "") + (c(Ca.data) ? f(l(Ca.data)) : "") + "</p>" : "")
+ "</div></div>";
}
else if ($a.tipo === "sobre") {
bb = '<div class="tp-full">' + Sa("foto de apresentação") + '<div class="tp-sombra"></div>' + Ta
+ '<div class="tp-sobre-txt">'
+ ($a.mostrarLogo && Ma ? '<div class="tp-logo tp-logo-c">' + Ma + "</div>" : "")
+ '<h2 class="tp-vazado">' + f(db) + "</h2>"
+ '<p class="tp-sobre-p">' + g($a.texto) + "</p>"
+ "</div></div>";
}
else if ($a.tipo === "servicos") {
var eb = h($a.itens).map(function (ub) {
var vb = ub.indexOf("|");
var wb = vb > -1 ? ub.slice(0, vb).trim() : ub, xb = vb > -1 ? ub.slice(vb + 1).trim() : "";
return '<div class="tp-serv-card"><b>' + f(wb) + "</b>" + (xb ? "<span>" + f(xb) + "</span>" : "") + "</div>";
}).join("");
bb = '<h2 class="tp-h2">' + f(db) + '</h2><div class="tp-rule"></div>'
+ (c($a.abertura) ? '<p class="tp-p">' + g($a.abertura) + "</p>" : "")
+ (eb ? '<div class="tp-serv">' + eb + "</div>" : "")
+ (c($a.fechamento) ? '<p class="tp-p tp-solto">' + g($a.fechamento) + "</p>" : "");
}
else if ($a.tipo === "imagens") {
function figura(ub, vb) {
var wb = Ha(ub, "tp-gal");
return c(vb) ? '<figure class="tp-fig">' + wb + "<figcaption>" + f(vb) + "</figcaption></figure>" : wb;
}
bb = '<h2 class="tp-h2">' + f(db) + '</h2><div class="tp-rule"></div>'
+ '<div class="tp-galeria">'
+ figura("imagem 1 do projeto", $a.cap1) + figura("imagem 2 do projeto", $a.cap2) + figura("imagem 3 do projeto", $a.cap3)
+ "</div>"
+ (c($a.legenda) ? '<p class="tp-leg">' + g($a.legenda) + "</p>" : "");
}
else if ($a.tipo === "texto") {
var fb = h($a.itens);
var gb = !fb.length && $a.usarComercial;
if (gb) fb = h(Ja.incluso);
var hb = (gb && !c($a.observacao)) ? h(Ja.excluso) : [];
bb = '<h2 class="tp-h2">' + f(db) + '</h2><div class="tp-rule"></div>'
+ (c($a.abertura) ? '<p class="tp-p">' + g($a.abertura) + "</p>" : "")
+ (fb.length ? '<p class="tp-p tp-rot">' + f($a.rotuloLista) + "</p><ul class=\"tp-ul\">"
+ fb.map(function (ub) { return "<li>" + f(ub.replace(/;$/, "")) + "</li>"; }).join("") + "</ul>" : "")
+ (hb.length ? '<p class="tp-p tp-rot tp-obs"><b>' + f($a.obsTitulo) + "</b></p><ul class=\"tp-ul\">"
+ hb.map(function (ub) { return "<li>" + f(ub.replace(/;$/, "")) + "</li>"; }).join("") + "</ul>" : "")
+ (c($a.observacao) ? '<p class="tp-obs"><b>' + f($a.obsTitulo) + "</b> " + g($a.observacao) + "</p>" : "");
}
else if ($a.tipo === "investimento") {
bb = '<h2 class="tp-h1c">' + f(db) + "</h2>" + pa($a, Ia, Ba)
+ (c($a.nota) ? '<p class="tp-leg">' + g($a.nota) + "</p>" : "")
+ R($a, Ia);
var ib = $a.ocultarPagamento ? "" : c(Ja.condicoesPagamento);
if (ib) {
bb += '<h3 class="tp-h1c tp-h3pag">' + f($a.tituloPagamento) + "</h3>"
+ '<p class="tp-pag">' + g(ib) + "</p>";
}
}
else if ($a.tipo === "cronograma") {
bb = '<h2 class="tp-h2">' + f(db) + '</h2><div class="tp-rule"></div>'
+ (c($a.abertura) ? '<p class="tp-p">' + g($a.abertura) + "</p>" : "")
+ ra($a, Ca.cronograma)
+ (c($a.legenda) ? '<p class="tp-leg">' + g($a.legenda) + "</p>" : "");
}
else if ($a.tipo === "condicoes") {
var jb = h($a.paragrafos);
if ($a.usarPrazo && c(Ja.prazoExecucao)) jb.push("Prazo de execução: " + c(Ja.prazoExecucao).replace(/\.$/, "") + ".");
if ($a.usarGarantia && c(Ja.garantia)) jb.push("Garantia: " + c(Ja.garantia).replace(/\.$/, "") + ".");
bb = '<h2 class="tp-h2">' + f(db) + '</h2><div class="tp-rule"></div>'
+ jb.map(function (ub) { return '<p class="tp-p tp-solto">' + f(ub) + "</p>"; }).join("");
}
else if ($a.tipo === "encerramento") {
bb = '<div class="tp-full">' + Sa("foto de encerramento") + '<div class="tp-sombra"></div>' + Ta
+ '<div class="tp-fim-txt">'
+ ($a.mostrarLogo && Ma ? '<div class="tp-logo tp-logo-g">' + Ma + "</div>" : "")
+ '<p class="tp-fim-p">' + g($a.frase) + "</p>"
+ "</div></div>";
}
else if ($a.tipo === "contato") {
var kb = "";
if ($a.mostrarFoto) kb = Ha("foto da equipe", "tp-contato-img");
else Ga++;
bb = '<p class="tp-marca">' + f(c(Ka.nome)) + '</p><div class="tp-rule"></div>'
+ (!kb ? "" : ($a.molduraCelular ? '<div class="tp-cel"><div class="tp-cel-tela">' + kb + "</div></div>" : '<div class="tp-contato-livre">' + kb + "</div>"))
+ '<h2 class="tp-h1c tp-h1e">' + f(db) + "</h2>"
+ '<div class="tp-contatos">' + O($a, Ka) + "</div>"
+ P($a, Ka, La);
}
else if ($a.tipo === "assinatura") {
var lb = Ca.validade || {};
bb = '<h2 class="tp-h2">' + f(db) + '</h2><div class="tp-rule"></div>'
+ (c($a.texto) ? '<p class="tp-p">' + g($a.texto) + "</p>" : "")
+ ($a.mostrarValidade && c(lb.texto) ? '<p class="tp-p">' + f(lb.texto) + "</p>" : "")
+ '<p class="tp-p tp-local">' + f(c(Ka.cidade) || "____________________") + ", " + f(l(Ca.data)) + ".</p>"
+ '<div class="tp-assin"><div><div class="tp-linha"></div>' + f(c(Ka.nome) || "Contratada") + "</div>"
+ '<div><div class="tp-linha"></div>' + f(c(Ca.cliente) || "Contratante") + "</div></div>"
+ Q($a, Ka, Ca);
}
else if ($a.tipo === "capa_classica") bb = $($a, Ca, Ba, Ia, Ma);
else if ($a.tipo === "apresentacao") bb = '<h2 class="tp-h2">' + f(db) + '</h2><div class="tp-rule"></div>' + aa($a, Ca);
else if ($a.tipo === "escopo_etapas") bb = '<h2 class="tp-h2">' + f(db) + '</h2><div class="tp-rule"></div>' + ba($a, Ia);
else if ($a.tipo === "incluso") bb = '<h2 class="tp-h2">' + f(db) + '</h2><div class="tp-rule"></div>' + Y($a.tituloIncluso, V($a.textoIncluso, Ja.incluso), $a.tituloExcluso, V($a.textoExcluso, Ja.excluso));
else if ($a.tipo === "premissas") bb = '<h2 class="tp-h2">' + f(db) + '</h2><div class="tp-rule"></div>' + ca($a, Ca);
else if ($a.tipo === "comercial") bb = '<h2 class="tp-h2">' + f(db) + '</h2><div class="tp-rule"></div>' + ea($a, Ca);
else if ($a.tipo === "bdi") bb = '<h2 class="tp-h2">' + f(db) + '</h2><div class="tp-rule"></div>' + da($a, Ca);
else if ($a.tipo === "responsabilidades") bb = '<h2 class="tp-h2">' + f(db) + '</h2><div class="tp-rule"></div>' + Y($a.tituloContratada, V($a.textoContratada, Ja.respContratada), $a.tituloContratante, V($a.textoContratante, Ja.respContratante));
var mb = ($a.tipo === "capa" || $a.tipo === "sobre" || $a.tipo === "encerramento" || $a.tipo === "capa_classica");
var nb = !Ra && ($a.tipo === "texto" || $a.tipo === "condicoes" || $a.tipo === "imagens");
if (!mb) bb = Ua + bb + Wa;
if (Na) bb = '<div class="tp-wm">' + f(Na) + "</div>" + bb;
if (Xa && !mb) bb = '<div class="tp-wm tp-wm-emp">' + f(Xa) + "</div>" + bb;
var ob = "tp-pg" + (Oa ? " tp-vert" : "")
+ ($a.tipo === "cronograma" && $a.modo === "gantt" && !Oa && qa(Ca.cronograma) ? " tp-paisagem" : "")
+ (mb ? " tp-cheia" : "")
+ (mb && Ba.estilo.logoEscuro ? " tp-logo-" + Ba.estilo.logoEscuro : "")
+ (nb ? " tp-escura" : "")
+ (!mb && Qa ? " tp-com-rodape" : "");
var pb = ($a.tipo === "capa" || $a.tipo === "sobre" || $a.tipo === "encerramento")
? "" : y(Ba, nb);
var qb = w($a.tipografia || v(null));
var rb = u($a.formas || t(null));
var sb = [pb, qb, rb].filter(Boolean).join(";");
var tb = sb ? (' style="' + sb + '"') : "";
return '<section class="' + ob + '"' + tb + ($a.tipo === "bdi" ? ' data-tp-bdi="1"' : "") + ">" + bb + "</section>";
}).join("");
return '<div class="tp-doc" style="' + oa(Ba, Da) + '">' + _a + "</div>";
};
function D(za) { return String(za == null ? "" : za).replace(/"/g, "'"); }
function E(za) {
var Aa = "var(--tp-titulo)", Ba = "var(--tp-destaque)", Ca = "var(--tp-destaque2)";
if (za === "cheia") {
return '<svg class="tp-orn tp-orn-cheia" viewBox="0 0 210 297" preserveAspectRatio="none" aria-hidden="true">'
+ '<g fill="none" stroke-linecap="round">'
+ '<path d="M-10 322 C 60 245, 140 262, 240 175" stroke="' + Aa + '" stroke-width="16" opacity=".32"/>'
+ '<path d="M-20 300 C 50 220, 125 238, 235 135" stroke="' + Ba + '" stroke-width="7" opacity=".75"/>'
+ '<path d="M-30 280 C 55 195, 130 215, 240 95" stroke="' + Ca + '" stroke-width="3.2" opacity=".9"/>'
+ '<path d="M125 -15 C 150 55, 200 75, 245 45" stroke="' + Ba + '" stroke-width="4" opacity=".55"/>'
+ '<path d="M150 -15 C 170 45, 215 62, 250 30" stroke="' + Ca + '" stroke-width="2" opacity=".6"/>'
+ "</g></svg>";
}
if (za === "canto") {
return '<svg class="tp-orn tp-orn-canto" viewBox="0 0 100 100" aria-hidden="true"><g fill="none" stroke-linecap="round">'
+ '<path d="M-5 90 C 30 40, 60 45, 105 5" stroke="' + Aa + '" stroke-width="9" opacity=".18"/>'
+ '<path d="M10 100 C 45 55, 70 60, 110 25" stroke="' + Ba + '" stroke-width="5" opacity=".45"/>'
+ '<path d="M25 105 C 55 70, 80 72, 112 45" stroke="' + Ca + '" stroke-width="2.5" opacity=".7"/>'
+ "</g></svg>";
}
return '<svg class="tp-orn tp-orn-pe" viewBox="0 0 100 60" aria-hidden="true"><g fill="none" stroke-linecap="round">'
+ '<path d="M-5 65 C 25 20, 55 25, 105 -5" stroke="' + Ca + '" stroke-width="2.5" opacity=".55"/>'
+ '<path d="M-5 75 C 30 35, 60 40, 108 8" stroke="' + Ba + '" stroke-width="4" opacity=".35"/>'
+ "</g></svg>";
}
function F(za) { return c(za).replace(/\D/g, ""); }
function G(za, Aa) {
var Ba = F(za);
if (!Ba) return "";
if (Ba.length <= 11) Ba = "55" + Ba;
var Ca = c(Aa) ? "?text=" + encodeURIComponent(c(Aa)) : "";
return "https://wa.me/" + Ba + Ca;
}
function H(za) { var Aa = F(za); return Aa ? "tel:+" + (Aa.length <= 11 ? "55" + Aa : Aa) : ""; }
function I(za) { var Aa = c(za); return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(Aa) ? "mailto:" + Aa : ""; }
function J(za) {
var Aa = c(za); if (!Aa) return "";
if (/^https?:\/\//i.test(Aa)) return Aa;
if (/^[\w.-]+\.[a-z]{2,}(\/|$)/i.test(Aa)) return "https://" + Aa;
return "";
}
function K(za) { var Aa = c(za).replace(/^@/, ""); return /^[\w.]+$/.test(Aa) ? "https://instagram.com/" + Aa : ""; }
function L(za) { var Aa = c(za); return /^https?:\/\//i.test(Aa) ? Aa : ""; }
function M(za, Aa, Ba) {
return za ? '<a href="' + f(za) + '" target="_blank" rel="noopener"' + (Ba ? ' class="' + Ba + '"' : "") + ">" + f(Aa) + "</a>" : f(Aa);
}
function N(za, Aa) {
var Ba = !!za.usarEmpresa;
function Ca(Da, Ea) { return c(Da) || (Ba ? c(Ea) : ""); }
return {
pessoas: c(za.pessoas),
redes: Ca(za.redes, Aa.instagram),
telefone: Ca(za.telefone, Aa.telefone),
whatsapp: Ca(za.whatsapp, Aa.whatsapp),
email: Ca(za.email, Aa.email),
site: Ca(za.site, Aa.site),
endereco: Ca(za.endereco, Aa.endereco)
};
}
function O(za, Aa) {
var Ba = N(za, Aa);
return (Ba.pessoas ? "<div>" + f(Ba.pessoas) + "</div>" : "")
+ (Ba.telefone ? "<div>" + M(H(Ba.telefone), Ba.telefone) + "</div>" : "")
+ (Ba.whatsapp && Ba.whatsapp !== Ba.telefone ? "<div>WhatsApp " + M(G(Ba.whatsapp, ""), Ba.whatsapp) + "</div>" : "")
+ (Ba.email ? "<div>" + M(I(Ba.email), Ba.email) + "</div>" : "")
+ (Ba.site ? "<div>" + M(J(Ba.site), Ba.site) + "</div>" : "")
+ (Ba.redes ? "<div>" + M(K(Ba.redes), Ba.redes) + "</div>" : "")
+ (Ba.endereco ? '<div class="tp-end">' + f(Ba.endereco) + "</div>" : "");
}
function P(za, Aa, Ba) {
var Ca = N(za, Aa);
var Da = Ca.whatsapp ? G(Ca.whatsapp, "Olá! Recebi a proposta de " + c(Aa.nome) + " e gostaria de conversar.") : "";
var Ea = za.botaoPlanilha ? L(Ba && Ba.planilha) : "";
var Fa = "";
if (Da) Fa += '<a class="tp-btn tp-btn-2" href="' + f(Da) + '" target="_blank" rel="noopener">' + f(c(za.textoZap) || "Falar no WhatsApp") + "</a>";
if (Ea) Fa += '<a class="tp-btn" href="' + f(Ea) + '" target="_blank" rel="noopener">' + f(c(za.textoBotao) || "Abrir a planilha desta proposta") + "</a>";
return Fa ? '<div class="tp-botoes">' + Fa + "</div>" : "";
}
function Q(za, Aa, Ba) {
if (!za.botaoAceite) return "";
var Ca = G(Aa.whatsapp || Aa.telefone,
"Aceito a proposta" + (c(Ba.numero) ? " " + c(Ba.numero) : "") + (c(Aa.nome) ? " da " + c(Aa.nome) : "") + ". Podemos seguir?");
if (!Ca) return "";
return '<div class="tp-botoes"><a class="tp-btn tp-btn-2" href="' + f(Ca) + '" target="_blank" rel="noopener">'
+ f(c(za.textoAceite) || "Aceitar esta proposta pelo WhatsApp") + "</a></div>";
}
function R(za, Aa) {
var Ba = e(Aa && Aa.opcionais).filter(function (Da) { return e(Da.linhas).length; });
if (!Ba.length) return "";
var Ca = "";
Ba.forEach(function (Da) {
if (c(Da.nome)) Ca += '<tr class="tp-grupo"><td colspan="2">' + f(Da.nome) + "</td></tr>";
e(Da.linhas).forEach(function (Ea) {
var Fa = d(Ea.qtd) > 0 ? (j(Ea.qtd) + (c(Ea.unidade) ? " " + f(Ea.unidade) : "")) : "";
Ca += "<tr><td>" + f(Ea.descricao) + (Fa ? ' <span class="tp-qtd">' + Fa + "</span>" : "")
+ '</td><td class="tp-num">' + f(i(Ea.total)) + "</td></tr>";
});
});
return '<h3 class="tp-h1c tp-h3pag">' + f(c(za.tituloOpcionais) || "ADICIONAIS OPCIONAIS") + "</h3>"
+ (c(za.textoOpcionais) ? '<p class="tp-p tp-opc-txt">' + g(za.textoOpcionais) + "</p>" : "")
+ '<table class="tp-tbl tp-opc"><tbody>' + Ca + "</tbody></table>"
+ '<p class="tp-total tp-opc-tot">Adicionais: <b>' + f(i(Aa.totalOpcional)) + "</b>"
+ '<span class="tp-opc-nota"> — não incluídos no valor total acima</span></p>';
}
function S(za) {
var Aa = [];
if (c(za.nome)) Aa.push("<b>" + f(za.nome) + "</b>");
if (c(za.cnpj)) Aa.push("CNPJ " + f(za.cnpj));
if (c(za.telefone)) Aa.push(M(H(za.telefone), za.telefone));
if (c(za.whatsapp) && c(za.whatsapp) !== c(za.telefone)) Aa.push(M(G(za.whatsapp, ""), "WhatsApp " + za.whatsapp));
if (c(za.email)) Aa.push(M(I(za.email), za.email));
if (c(za.site)) Aa.push(M(J(za.site), za.site));
if (c(za.instagram)) Aa.push(M(K(za.instagram), za.instagram));
if (!Aa.length && c(za.contato)) Aa.push(f(za.contato));
if (c(za.endereco)) Aa.push(f(za.endereco) + (c(za.cidade) ? " — " + f(za.cidade) : ""));
if (!Aa.length) return "";
return '<div class="tp-rodape">' + Aa.map(function (Ba) { return "<span>" + Ba + "</span>"; }).join("") + "</div>";
}
function T(za) { var Aa = j(za); return Aa.replace(/,00$/, "") + "%"; }
function U(za) {
var Aa = za.indexOf("|");
return Aa > -1 ? [za.slice(0, Aa).trim(), za.slice(Aa + 1).trim()] : ["", za.trim()];
}
function V(za, Aa) {
var Ba = h(za);
return Ba.length ? Ba : h(Aa);
}
function W(za) {
if (!za.length) return "";
return '<ul class="tp-ul">' + za.map(function (Aa) { return "<li>" + f(Aa.replace(/;$/, "")) + "</li>"; }).join("") + "</ul>";
}
function X(za, Aa) {
if (!Aa.length) return "";
if (Aa.length === 1) return '<p class="tp-p"><b>' + f(za) + "</b> " + f(Aa[0]) + "</p>";
return '<p class="tp-p tp-rot"><b>' + f(za) + "</b></p>" + W(Aa);
}
function Y(za, Aa, Ba, Ca) {
return '<div class="tp-cols">'
+ '<div><h3 class="tp-h3">' + f(za) + "</h3>" + (Aa.length ? W(Aa) : '<p class="tp-vaziotxt">—</p>') + "</div>"
+ '<div><h3 class="tp-h3">' + f(Ba) + "</h3>" + (Ca.length ? W(Ca) : '<p class="tp-vaziotxt">—</p>') + "</div>"
+ "</div>";
}
function Z(za) {
return c(za) ? '<div class="tp-rodape tp-rodape-nome"><span>' + f(za) + "</span></div>" : "";
}
function _(za, Aa, Ba) {
if (za.fonteDePrecos === "ocultar") return "";
if (Aa.citar === false && za.fonteDePrecos === "padrao") return "";
if (za.fonteDePrecos === "proprio") return c(za.textoFonte) ? '<p class="tp-p">' + g(za.textoFonte) + "</p>" : "";
var Ca = c(Aa.bases);
if (!Ca) return "";
var Da = "Esta proposta foi elaborada com base nas informações disponibilizadas e em composições de custos referenciadas "
+ (d(Aa.nBases) > 1 ? "nas bases de preços " : "na base de preços ") + "<b>" + f(Ca) + "</b>.";
if (Ba && d(Aa.bdiPct) > 0) Da += " Os preços já incluem o BDI (" + f(T(Aa.bdiPct)) + ").";
return '<p class="tp-p">' + Da + "</p>";
}
function $(za, Aa, Ba, Ca, Da) {
var Ea = Aa.empresa || {}, Fa = Aa.validade || {}, Ga = Aa.textos || {};
function Ha(La, Ma, Na) {
return '<div class="tp-cc-row"><span>' + f(La) + "</span><b" + (Na ? ' class="tp-cc-valor"' : "") + ">" + Ma + "</b></div>";
}
var Ia = "";
if (c(Aa.cliente)) Ia += Ha("Cliente", f(Aa.cliente));
if (za.mostrarNumero && c(Aa.numero)) Ia += Ha("Proposta nº", f(Aa.numero));
if (za.mostrarNumero && c(Aa.data)) Ia += Ha("Data", f(l(Aa.data)));
if (za.mostrarValidade) {
var Ja = c(Fa.ate) || c(Fa.texto).replace(/^Validade desta proposta:\s*/i, "").replace(/^Válida até\s*/i, "").replace(/\.$/, "");
if (Ja) Ia += Ha("Validade", f(Ja));
}
if (za.mostrarValor) {
if (d(Ca.totalOpcional) > 0) Ia += Ha("Adicionais opcionais", f(i(Ca.totalOpcional)) + ' <span class="tp-cc-nota">(não incluídos no valor total)</span>');
Ia += Ha("Valor total", f(i(Ca.total)), true);
}
var Ka = [];
if (za.mostrarEmpresa) {
if (c(Ea.nome)) Ka.push(f(Ea.nome));
if (c(Ea.cnpj)) Ka.push("CNPJ " + f(Ea.cnpj));
if (c(Ea.endereco)) Ka.push(f(Ea.endereco)); else if (c(Ea.cidade)) Ka.push(f(Ea.cidade));
if (c(Ga.credito)) Ka.push(f(Ga.credito));
}
return '<div class="tp-cc" style="background-color:' + f(Ba.estilo.corFundoEscuro) + '">'
+ '<div class="tp-cc-top">' + (za.mostrarLogo && Da ? '<div class="tp-logo">' + Da + "</div>" : "") + "</div>"
+ '<div class="tp-cc-mid">'
+ (c(za.kicker) ? '<div class="tp-cc-kicker">' + f(za.kicker) + "</div>" : "")
+ '<h1 class="tp-cc-h1">' + f(c(Aa.obra) || "Proposta") + "</h1>"
+ (za.mostrarObra && c(Aa.obraNome) ? '<div class="tp-cc-obra">' + f(Aa.obraNome) + "</div>" : "")
+ "</div>"
+ (Ia ? '<div class="tp-cc-info">' + Ia + "</div>" : "")
+ (Ka.length ? '<div class="tp-cc-rod">' + Ka.join(" · ") + "</div>" : "")
+ "</div>";
}
function aa(za, Aa) {
var Ba = Aa.comercial || {}, Ca = Aa.empresa || {}, Da = Aa.referencia || {};
var Ea = c(za.texto) || c(Ba.apresentacao);
var Fa = Ea ? '<p class="tp-p">' + g(Ea) + "</p>"
: '<p class="tp-p">A <b>' + f(c(Ca.nome) || "empresa") + "</b> atua em projetos e execução de obras de engenharia e arquitetura, "
+ "comprometida com qualidade técnica, transparência e cumprimento de prazos. Apresentamos a seguir nossa proposta para o empreendimento em referência.</p>";
return Fa + _(za, Da, za.mostrarBdi);
}
function ba(za, Aa) {
function Ba(Ea) {
var Fa = (Ea.qtdItens !== undefined) ? d(Ea.qtdItens) : e(Ea.linhas).length;
return "<li>" + (za.mostrarCodigo && c(Ea.codigo) ? "<b>" + f(Ea.codigo) + "</b> — " : "") + f(c(Ea.nome) || "Serviços")
+ (za.mostrarQtdItens ? ' <span class="tp-qtd">(' + Fa + (Fa === 1 ? " item)" : " itens)") + "</span>" : "") + "</li>";
}
var Ca = e(Aa.grupos), Da = e(Aa.opcionais);
return (c(za.abertura) ? '<p class="tp-p">' + g(za.abertura) + "</p>" : "")
+ (Ca.length ? '<ul class="tp-ul">' + Ca.map(Ba).join("") + "</ul>" : '<p class="tp-vaziotxt">—</p>')
+ (Da.length ? (c(za.textoOpcionais) ? '<p class="tp-p">' + g(za.textoOpcionais) + "</p>" : "") + '<ul class="tp-ul">' + Da.map(Ba).join("") + "</ul>" : "")
+ (c(za.fechamento) ? '<p class="tp-p tp-solto">' + g(za.fechamento) + "</p>" : "");
}
function ca(za, Aa) {
var Ba = Aa.comercial || {}, Ca = Aa.referencia || {};
var Da = X(za.rotuloPremissas, V(za.premissas, Ba.premissas))
+ X(za.rotuloMetodologia, V(za.metodologia, Ba.metodologia));
var Ea = [];
var Fa = Ca.citar === false;
if (za.fonteDePrecos === "padrao" && !Fa && c(Ca.bases)) Ea.push("<b>" + (d(Ca.nBases) > 1 ? "Bases de preços:" : "Base de preços:") + "</b> " + f(Ca.bases));
else if (za.fonteDePrecos === "proprio" && c(za.textoFonte)) Ea.push(g(za.textoFonte));
if (za.mostrarRegime && !Fa && c(Ca.regime)) Ea.push("regime <b>" + f(Ca.regime) + "</b>");
if (za.mostrarBdiTcu) Ea.push("BDI conforme metodologia do Acórdão TCU nº 2.622/2013");
if (Ea.length) Da += '<p class="tp-p">' + Ea.join(", ") + ".</p>";
return Da;
}
function da(za, Aa) {
var Ba = Aa.bdi || {}, Ca = e(Ba.parcelas);
var Da = c(za.abertura) ? '<p class="tp-p">' + g(za.abertura) + "</p>" : "";
if (!Ca.length) {
Da += '<p class="tp-p">BDI de <b>' + f(j(Ba.percentual)) + "%</b> sobre o custo direto. "
+ "A composição por parcela não foi detalhada neste orçamento.</p>";
} else {
Da += '<table class="tp-tbl tp-bdi"><thead><tr><th class="tp-col-cod">Sigla</th><th>Parcela</th><th class="tp-num">Percentual</th></tr></thead><tbody>'
+ Ca.map(function (Ea) { return "<tr><td>" + f(c(Ea.sigla)) + "</td><td>" + f(c(Ea.nome)) + '</td><td class="tp-num">' + f(j(Ea.pct)) + "%</td></tr>"; }).join("")
+ '</tbody><tfoot><tr><td colspan="2">BDI aplicado aos preços</td><td class="tp-num">' + f(j(Ba.percentual)) + "%</td></tr></tfoot></table>";
if (Ba.confere === false && Ba.calculado != null)
Da += '<p class="tp-leg">Pela fórmula, as parcelas acima resultam em ' + f(j(Ba.calculado)) + "%; o percentual aplicado aos preços é o da última linha.</p>";
}
if (za.mostrarFormula && c(Ba.formula)) Da += '<p class="tp-leg"><b>Fórmula:</b> ' + f(c(Ba.formula)) + "</p>"
+ '<p class="tp-leg">AC = administração central; S = seguro; R = risco; G = garantia; DF = despesas financeiras; L = lucro; I = impostos. Cada sigla entra em fração (4% = 0,04).</p>';
if (c(za.nota)) Da += '<p class="tp-leg">' + g(za.nota) + "</p>";
return Da;
}
function ea(za, Aa) {
var Ba = Aa.comercial || {}, Ca = Aa.validade || {};
function Da(Fa, Ga) { return c(Ga) ? '<div class="tp-bloco"><h3 class="tp-h3">' + f(Fa) + "</h3><p>" + g(Ga) + "</p></div>" : ""; }
var Ea = "";
if (za.mostrarPagamento) Ea += Da(za.rotuloPagamento, Ba.condicoesPagamento);
if (za.mostrarPrazo) Ea += Da(za.rotuloPrazo, Ba.prazoExecucao);
if (za.mostrarValidade) Ea += Da(za.rotuloValidade, c(Ba.validadeProposta) || c(Ca.texto).replace(/^Validade desta proposta:\s*/i, ""));
if (za.mostrarGarantia) Ea += Da(za.rotuloGarantia, Ba.garantia);
h(za.extras).forEach(function (Fa) { var Ga = U(Fa); if (Ga[1]) Ea += Da(Ga[0] || "Condição", Ga[1]); });
return Ea || '<p class="tp-vaziotxt">—</p>';
}
function fa(za, Aa, Ba) {
var Ca = !!za.mostrarPeso;
var Da = Aa.map(function (Ea) {
return "<tr><td>" + f(c(Ea.codigo)) + "</td><td>" + f(c(Ea.nome) || "Serviços") + '</td><td class="tp-num">' + f(i(Ea.total)) + "</td>"
+ (Ca ? '<td class="tp-num">' + f(T(Ea.peso)) + "</td>" : "") + "</tr>";
}).join("");
return '<table class="tp-tbl tp-res"><thead><tr><th class="tp-col-cod">Etapa</th><th>' + f(za.colTrabalho) + '</th><th class="tp-num">' + f(za.colValor) + "</th>"
+ (Ca ? '<th class="tp-num">Peso</th>' : "") + "</tr></thead>"
+ "<tbody>" + (Da || '<tr><td colspan="' + (Ca ? 4 : 3) + '" class="tp-vaziotxt">Nenhuma etapa com preço.</td></tr>') + "</tbody>"
+ '<tfoot><tr><td colspan="2">Valor total da proposta</td><td class="tp-num">' + f(i(Ba.total)) + "</td>" + (Ca ? '<td class="tp-num">100%</td>' : "") + "</tr></tfoot></table>";
}
function ga(za, Aa, Ba) {
var Ca = "";
Aa.forEach(function (Da) {
if (c(Da.nome)) Ca += '<tr class="tp-grupo"><td colspan="5">' + (c(Da.codigo) ? f(Da.codigo) + " — " : "") + f(Da.nome) + "</td></tr>";
e(Da.linhas).forEach(function (Ea) {
Ca += "<tr><td>" + f(Ea.descricao) + "</td><td>" + f(c(Ea.unidade)) + '</td><td class="tp-num">' + (d(Ea.qtd) > 0 ? f(j(Ea.qtd)) : "")
+ '</td><td class="tp-num">' + (Ea.unitario !== undefined && Ea.unitario !== null ? f(i(Ea.unitario)) : "") + '</td><td class="tp-num">' + f(i(Ea.total)) + "</td></tr>";
});
});
if (!Ca) Ca = '<tr><td colspan="5" class="tp-vaziotxt">Nenhum item com preço.</td></tr>';
return '<table class="tp-tbl tp-ana"><thead><tr><th>' + f(za.colTrabalho) + '</th><th>Un.</th><th class="tp-num">Quant.</th><th class="tp-num">Unitário</th><th class="tp-num">' + f(za.colValor) + "</th></tr></thead>"
+ "<tbody>" + Ca + "</tbody></table>"
+ '<p class="tp-total">Valor total: <b>' + f(i(Ba.total)) + "</b></p>";
}
function ha(za, Aa, Ba) {
var Ca = Aa.some(function (Ga) { return e(Ga.linhas).some(function (Ha) { return e(Ha.insumos).length > 0; }); });
if (!Ca) {
return '<p class="tp-leg">As composições deste orçamento não estavam disponíveis ao gerar o documento; abaixo, cada item com quantidade, unidade, unitário e total.</p>'
+ ga(za, Aa, Ba);
}
var Da = { MO: "Mão de obra", MAT: "Material", EQ: "Equipamento" };
function Ea(Ga) { Ga = c(Ga); return /[A-Za-z0-9]/.test(Ga) ? '<span class="tp-cod">' + f(Ga) + "</span> " : ""; }
var Fa = "";
Aa.forEach(function (Ga) {
if (c(Ga.nome)) Fa += '<tr class="tp-grupo"><td colspan="6">' + (c(Ga.codigo) ? f(Ga.codigo) + " — " : "") + f(Ga.nome) + "</td></tr>";
e(Ga.linhas).forEach(function (Ha) {
Fa += '<tr class="tp-item"><td>' + Ea(Ha.codigo) + f(Ha.descricao) + "</td><td>" + f(c(Ha.unidade))
+ '</td><td class="tp-num"></td><td class="tp-num">' + (d(Ha.qtd) > 0 ? f(j(Ha.qtd)) : "")
+ '</td><td class="tp-num">' + (Ha.unitario !== undefined && Ha.unitario !== null ? f(i(Ha.unitario)) : "") + '</td><td class="tp-num">' + f(i(Ha.total)) + "</td></tr>";
e(Ha.insumos).forEach(function (Ia) {
Fa += '<tr class="tp-ins"><td class="tp-ins-d">' + Ea(Ia.codigo) + f(Ia.descricao)
+ (Da[Ia.categoria] ? ' <span class="tp-cat">' + Da[Ia.categoria] + "</span>" : "") + (Ia.sub ? ' <span class="tp-cat">composição</span>' : "")
+ "</td><td>" + f(c(Ia.unidade)) + '</td><td class="tp-num">' + f(k(Ia.coef)) + '</td><td class="tp-num">' + f(j(Ia.qtd))
+ '</td><td class="tp-num">' + f(i(Ia.unitario)) + '</td><td class="tp-num">' + f(i(Ia.total)) + "</td></tr>";
});
});
});
return '<table class="tp-tbl tp-comp"><thead><tr><th>' + f(za.colTrabalho) + " / composição</th><th>Un.</th>"
+ '<th class="tp-num">Coef.</th><th class="tp-num">Quant.</th><th class="tp-num">Unitário</th><th class="tp-num">' + f(za.colValor) + "</th></tr></thead>"
+ "<tbody>" + Fa + "</tbody></table>"
+ '<p class="tp-total">Valor total: <b>' + f(i(Ba.total)) + "</b></p>"
+ '<p class="tp-leg">Insumos, coeficientes e preços conforme a planilha analítica do orçamento; os valores dos insumos estão na mesma base de preço dos itens.</p>';
}
function ia(za) {
if (!(d(za.totalDias) > 0)) return "";
return '<p class="tp-p">A execução está prevista em <b>' + d(za.totalDias) + " dias úteis</b>"
+ (d(za.totalSemanas) > 0 ? " (aproximadamente <b>" + d(za.totalSemanas) + " semanas</b>)" : "")
+ (c(za.inicio) ? ", com início em <b>" + f(za.inicio) + "</b>" : "")
+ (c(za.fim) ? " e conclusão prevista para <b>" + f(za.fim) + "</b>" : "") + ".</p>";
}
function ja(za) { return c(za.notaPrazos) ? '<p class="tp-leg">' + f(za.notaPrazos) + "</p>" : ""; }
function ka(za, Aa) {
var Ba = Aa.execucao || null;
var Ca = Ba ? ia(Ba) : "";
Ca += '<div class="tp-gantt">' + String(Aa.ganttHtml) + "</div>";
if (Ba) Ca += ma(za, Ba) + na(za, Aa) + ja(Ba);
return Ca;
}
function la(za, Aa) {
var Ba = Aa.execucao;
var Ca = ia(Ba);
var Da = e(Ba.etapas).map(function (Ea) {
var Fa = Math.max(0, Math.min(100, d(Ea.posPct))), Ga = Math.max(0, Math.min(100 - Fa, d(Ea.largPct)));
var Ha = Ea.marco
? '<span class="tp-gt-marco" style="left:' + Fa + '%"></span>'
: (Ga > 0 ? '<span class="tp-gt-b" style="left:' + Fa + "%;width:" + Math.max(1.5, Ga) + '%"></span>' : "");
return "<tr><td>" + (c(Ea.codigo) ? "<b>" + f(Ea.codigo) + "</b> " : "") + f(Ea.nome)
+ (Ea.opcional ? " <span class=\"tp-qtd\">(adicional opcional)</span>" : "") + "</td>"
+ '<td class="tp-gt-c"><span class="tp-gt-trilho">' + Ha + "</span></td>"
+ '<td class="tp-num">' + (Ea.marco ? "marco" : d(Ea.duracao) + " d") + "</td>"
+ '<td class="tp-num">' + f(c(Ea.inicio)) + '</td><td class="tp-num">' + f(c(Ea.fim)) + "</td></tr>";
}).join("");
Ca += '<table class="tp-tbl tp-gt"><thead><tr><th>Etapa</th><th class="tp-gt-c">Período</th><th class="tp-num">Prazo</th><th class="tp-num">Início</th><th class="tp-num">Término</th></tr></thead>'
+ "<tbody>" + Da + "</tbody></table>";
Ca += ma(za, Ba) + na(za, Aa) + ja(Ba);
return Ca;
}
function ma(za, Aa) {
if (!(za.mostrarPremissas && e(Aa.premissas).length)) return "";
return '<h3 class="tp-h3 tp-h3-sec">Premissas de prazo a cargo do contratante</h3>'
+ '<table class="tp-tbl tp-gt"><thead><tr><th>Nº</th><th>Premissa</th><th class="tp-num">Prazo</th><th class="tp-num">Até</th></tr></thead><tbody>'
+ Aa.premissas.map(function (Ba) {
return "<tr><td>" + f(c(Ba.numero)) + "</td><td>" + f(c(Ba.nome)) + '</td><td class="tp-num">' + (Ba.marco ? "na data" : d(Ba.prazoDias) + " d") + '</td><td class="tp-num">' + f(c(Ba.fim)) + "</td></tr>";
}).join("") + "</tbody></table>"
+ (c(Aa.fraseDasPremissas) ? '<p class="tp-leg"><b>' + f(Aa.fraseDasPremissas) + "</b> Estas linhas não têm preço nesta proposta: elas ocupam prazo e dependem do contratante.</p>" : "");
}
function na(za, Aa) {
var Ba = Aa.execucao, Ca = Ba.desembolso, Da = "";
if (!(za.mostrarDesembolso && Ca && e(Ca.lista).length)) return "";
Da += '<h3 class="tp-h3 tp-h3-sec">Cronograma físico-financeiro</h3>'
+ '<table class="tp-tbl tp-gt"><thead><tr><th>Mês</th><th class="tp-num">Previsão de desembolso</th><th class="tp-num">% do mês</th><th class="tp-num">% acumulado</th></tr></thead><tbody>'
+ Ca.lista.map(function (Ea) {
return "<tr><td>" + f(c(Ea.rotulo)) + '</td><td class="tp-num">' + f(i(Ea.valor)) + '</td><td class="tp-num">' + f(T(Ea.pct)) + '</td><td class="tp-num">' + f(T(Ea.acumPct)) + "</td></tr>";
}).join("")
+ '</tbody><tfoot><tr><td>Total</td><td class="tp-num">' + f(i(Ca.total)) + '</td><td class="tp-num">100%</td><td></td></tr></tfoot></table>'
+ '<p class="tp-leg">Distribuição estimada a partir da duração de cada etapa no cronograma acima. A medição e o faturamento seguem as condições comerciais desta proposta.</p>';
if (d(Aa.totalOpcional) > 0) {
Da += '<p class="tp-leg">Este cronograma de desembolso inclui os <b>adicionais opcionais</b> (' + f(i(Aa.totalOpcional))
+ "). Sem eles, o valor total da proposta é <b>" + f(i(Aa.totalObrigatorio)) + "</b>.</p>";
}
return Da;
}
function oa(za, Aa) {
return "--tp-titulo:" + za.estilo.corTitulo
+ ";--tp-texto:" + za.estilo.corTexto
+ ";--tp-destaque:" + za.estilo.corDestaque
+ ";--tp-destaque2:" + (za.estilo.corDestaque2 || za.estilo.corDestaque)
+ ";--tp-escuro:" + za.estilo.corFundoEscuro
+ ";--tp-f-tit:" + D(Aa.titulo)
+ ";--tp-f-txt:" + D(Aa.texto);
}
function pa(za, Aa, Ba) {
function Ca(Ia) {
return e(Ia).map(function (Ja) {
var Ka = d(Ja.qtd) > 0 ? (j(Ja.qtd) + (c(Ja.unidade) ? " " + f(Ja.unidade) : "")) : "";
return "<tr><td>" + f(Ja.descricao) + (Ka ? ' <span class="tp-qtd">' + Ka + "</span>" : "")
+ '</td><td class="tp-num">' + f(i(Ja.total)) + "</td></tr>";
}).join("");
}
function Da(Ia) {
if (Array.isArray(Ia.grupos)) {
return Ia.grupos.map(function (Ka) {
var La = { nome: c(Ka && Ka.nome), linhas: e(Ka && Ka.linhas) };
if (Ka && Ka.codigo !== undefined) La.codigo = c(Ka.codigo);
if (Ka && Ka.total !== undefined && Ka.total !== null) La.total = Ka.total;
if (Ka && Ka.peso !== undefined) La.peso = Ka.peso;
if (Ka && Ka.qtdItens !== undefined) La.qtdItens = Ka.qtdItens;
return La;
}).filter(function (Ka) { return Ka.linhas.length; });
}
var Ja = [];
if (e(Ia.madeira).length) Ja.push({ nome: "Material", linhas: e(Ia.madeira) });
if (e(Ia.mo).length) Ja.push({ nome: "Mão de obra", linhas: e(Ia.mo) });
return Ja;
}
var Ea = Da(Aa);
if (za.nivel === "resumido") {
var Fa = Ea.length && !Ea.some(function (Ia) { return !isFinite(+Ia.total) || Ia.total === undefined || Ia.total === null; });
if (Fa) return fa(za, Ea, Aa);
}
if (za.nivel === "analitico") return ga(za, Ea, Aa);
if (za.nivel === "composicoes") return ha(za, Ea, Aa);
var Ga;
if (za.detalhar) {
Ga = Ea.map(function (Ia) {
return (Ia.nome ? '<tr class="tp-grupo"><td colspan="2">' + f(Ia.nome) + "</td></tr>" : "")
+ Ca(Ia.linhas);
}).join("");
} else {
var Ha = [];
Ea.forEach(function (Ia) { Ia.linhas.forEach(function (Ja) { Ha.push(Ja); }); });
Ga = Ca(Ha);
}
if (!Ga) Ga = '<tr><td colspan="2" class="tp-vaziotxt">Nenhum item com preço.</td></tr>';
return '<table class="tp-tbl"><thead><tr><th>' + f(za.colTrabalho) + '</th><th class="tp-num">' + f(za.colValor) + "</th></tr></thead>"
+ "<tbody>" + Ga + "</tbody></table>"
+ '<p class="tp-total">Valor total: <b>' + f(i(Aa.total)) + "</b></p>";
}
function qa(za) {
var Aa = String((za && za.ganttHtml) || "");
return /^\s*<svg[\s>]/i.test(Aa) && !/<script/i.test(Aa);
}
function ra(za, Aa) {
if (!Aa || !e(Aa.etapas).length) {
return '<p class="tp-vaziotxt">Cronograma indisponível: o orçamento ainda não tem etapas com preço.</p>';
}
if (za.modo === "gantt") {
var Ba = qa(Aa);
if (Ba) return ka(za, Aa);
var Ca = !!(Aa.execucao && e(Aa.execucao.etapas).length);
return '<p class="tp-leg">O desenho do cronograma não pôde ser montado para este orçamento; abaixo, ' + (Ca ? "o cronograma por data." : "a distribuição por período.") + "</p>"
+ (Ca ? la(za, Aa) : ra({ modo: "", rotuloMes: za.rotuloMes, mostrarValores: za.mostrarValores }, Aa));
}
if (za.modo === "completo") {
if (Aa.execucao && e(Aa.execucao.etapas).length) return la(za, Aa);
return '<p class="tp-leg">O cronograma detalhado por data não pôde ser montado para este orçamento; abaixo, a distribuição por período.</p>'
+ ra({ modo: "", rotuloMes: za.rotuloMes, mostrarValores: za.mostrarValores }, Aa);
}
var Da = d(Aa.meses) || e(Aa.totaisMes).length || 1;
var Ea = c(za.rotuloMes) || "Mês";
var Fa = !!za.mostrarValores;
var Ga = "";
for (var Ha = 0; Ha < Da; Ha++) Ga += '<th class="tp-cr-m">' + f(Ea.slice(0, 1).toUpperCase()) + (Ha + 1) + "</th>";
var Ia = e(Aa.etapas).map(function (Pa) {
var Qa = "";
for (var Ra = 0; Ra < Da; Ra++) {
var Sa = d(e(Pa.pcts)[Ra]);
var Ta = d(e(Pa.meses)[Ra]);
var Ua = Sa > 0.5
? '<span class="tp-cr-b" style="width:' + Math.max(12, Math.min(100, Math.round(Sa))) + '%"></span>'
: "";
Qa += '<td class="tp-cr-c">' + Ua
+ (Fa && Ta > 0 ? '<span class="tp-cr-v">' + f(i(Ta)) + "</span>" : "") + "</td>";
}
return "<tr><td>" + (c(Pa.codigo) ? "<b>" + f(Pa.codigo) + "</b> " : "") + f(Pa.nome)
+ (Pa.opcional ? ' <span class="tp-qtd">(adicional opcional)</span>' : "")
+ '</td><td class="tp-num">' + f(i(Pa.total)) + "</td>" + Qa + "</tr>";
}).join("");
var Ja = "";
if (Fa) {
var Ka = "";
for (var La = 0; La < Da; La++) Ka += '<td class="tp-cr-c tp-num">' + f(i(d(e(Aa.totaisMes)[La]))) + "</td>";
Ja += "<tr><td>Previsto no mês</td>" + '<td class="tp-num">' + f(i(Aa.total)) + "</td>" + Ka + "</tr>";
}
var Ma = "";
for (var Na = 0; Na < Da; Na++) Ma += '<td class="tp-cr-c tp-num">' + j(d(e(Aa.acumPct)[Na])) + "%</td>";
Ja += "<tr><td>Acumulado</td>" + '<td class="tp-num">100,00%</td>' + Ma + "</tr>";
var Oa = d(Aa.totalOpcional) > 0
? '<p class="tp-p tp-opc-nota" style="font-size:11px">Este cronograma de desembolso inclui os <b>adicionais opcionais</b> ('
+ f(i(Aa.totalOpcional)) + '). Sem eles, o valor total da proposta é <b>' + f(i(Aa.totalObrigatorio)) + "</b>.</p>"
: "";
return '<table class="tp-tbl tp-cr"><thead><tr><th>Etapa</th><th class="tp-num">Valor</th>' + Ga + "</tr></thead>"
+ "<tbody>" + Ia + "</tbody><tfoot>" + Ja + "</tfoot></table>" + Oa;
}
b.css = function (za) {
var Aa = (c(za) === "vertical") ? "120mm 213mm" : "210mm 297mm";
return [
"@page{margin:0;size:" + Aa + "}",
"@page tp-paisagem{margin:0;size:297mm 210mm}",
".tp-doc{color:var(--tp-texto);font-family:var(--tp-f-txt);line-height:1.5}",
".tp-pg{position:relative;width:210mm;min-height:297mm;padding:18mm 16mm;box-sizing:border-box;overflow:hidden;page-break-after:always;background-color:#fff}",
".tp-pg.tp-paisagem{width:297mm;min-height:210mm;page:tp-paisagem}",
".tp-pg.tp-vert{width:120mm;min-height:213mm;padding:14mm 12mm}",
".tp-pg:last-child{page-break-after:auto}",
".tp-cheia{padding:0;color:#fff}",
".tp-escura{color:#fff}",
".tp-escura .tp-rule{background:rgba(255,255,255,.7)}",
".tp-full{position:absolute;inset:0}",
".tp-bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}",
".tp-sombra{position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.42) 0%,rgba(0,0,0,.12) 42%,rgba(0,0,0,.62) 100%)}",
".tp-vazio{display:flex;align-items:center;justify-content:center;background:repeating-linear-gradient(45deg,#e9e7e1,#e9e7e1 12px,#dedbd3 12px,#dedbd3 24px);color:#8b8474;font-size:11pt;letter-spacing:.06em;text-transform:uppercase}",
".tp-vazio.tp-bg{position:absolute;inset:0}",
".tp-capa-txt{position:absolute;left:0;right:0;top:26%;padding:0 12mm}",
".tp-logo{max-width:46mm;margin-bottom:8mm}",
".tp-vert .tp-logo{max-width:34mm}",
".tp-logo img,.tp-logo svg{max-width:100%;max-height:32mm;height:auto;width:auto;display:block;object-fit:contain}",
".tp-logo-clarear .tp-logo img{filter:brightness(0) invert(1)}",
".tp-logo-pastilha .tp-logo{background:#fff;border-radius:2.5mm;padding:3mm 4mm;display:inline-block;max-width:56mm}",
".tp-logo-pastilha .tp-logo-c,.tp-logo-pastilha .tp-logo-g{display:block;width:-moz-fit-content;width:fit-content;margin-left:auto;margin-right:auto}",
".tp-logo-c img,.tp-logo-c svg{margin:0 auto}",
".tp-logo-g img,.tp-logo-g svg{margin:0 auto;max-height:46mm}",
".tp-logo-c{margin:0 auto 6mm;max-width:44mm}",
".tp-logo-g{margin:0 auto 8mm;max-width:62mm}",
".tp-h1{font-family:var(--tp-f-tit);font-weight:700;font-size:calc(44pt * var(--tp-esc-tit,1));line-height:.94;letter-spacing:-.01em;text-transform:uppercase;margin:0 0 6mm;color:#fff}",
".tp-vert .tp-h1{font-size:calc(34pt * var(--tp-esc-tit,1))}",
".tp-chamada{font-family:var(--tp-f-tit);font-size:calc(13pt * var(--tp-esc-tit,1));text-transform:uppercase;letter-spacing:.02em;margin:0 0 4mm;color:#fff}",
".tp-num-capa{margin-top:3mm;opacity:.8;letter-spacing:.06em}",
".tp-cli{font-size:calc(12pt * var(--tp-esc-txt,1));letter-spacing:.12em;text-transform:uppercase;margin:0;color:rgba(255,255,255,.92)}",
".tp-sobre-txt{position:absolute;left:0;right:0;top:16%;padding:0 12mm}",
".tp-vazado{font-family:var(--tp-f-tit);font-size:calc(30pt * var(--tp-esc-tit,1));text-transform:uppercase;letter-spacing:.02em;margin:0 0 5mm;color:transparent;-webkit-text-stroke:1px rgba(255,255,255,.92);text-align:center}",
".tp-sobre-p{font-size:calc(12.5pt * var(--tp-esc-txt,1));line-height:1.55;margin:0;color:#fff}",
".tp-h2{font-family:var(--tp-f-tit);font-size:calc(17pt * var(--tp-esc-tit,1));font-weight:700;margin:0 0 4mm;letter-spacing:.01em}",
".tp-h1c{font-family:var(--tp-f-tit);font-size:calc(26pt * var(--tp-esc-tit,1));font-weight:700;text-transform:uppercase;text-align:center;color:var(--tp-titulo);margin:0 0 8mm;letter-spacing:.01em}",
".tp-h1e{margin-top:8mm}",
".tp-h3pag{font-size:calc(16pt * var(--tp-esc-tit,1));margin-top:9mm;margin-bottom:5mm}",
".tp-rule{height:1.4px;background:var(--tp-titulo);margin:0 0 7mm}",
".tp-p{font-size:calc(11.5pt * var(--tp-esc-txt,1));margin:0 0 4mm}",
".tp-solto{margin-bottom:6mm}",
".tp-rot{margin-bottom:2mm}",
".tp-ul{margin:0 0 5mm;padding-left:6mm;font-size:calc(11.5pt * var(--tp-esc-txt,1))}",
".tp-ul li{margin-bottom:2mm}",
".tp-obs{font-size:calc(11pt * var(--tp-esc-txt,1));margin:6mm 0 0}",
".tp-leg{font-size:calc(10.5pt * var(--tp-esc-txt,1));margin:4mm 0 0;opacity:.9}",
".tp-galeria{display:flex;flex-direction:column;gap:5mm}",
".tp-gal{width:100%;height:52mm;object-fit:cover;display:block}",
".tp-fig{margin:0}",
".tp-fig figcaption{font-size:calc(9.5pt * var(--tp-esc-txt,1));margin-top:1.5mm;opacity:.9}",
".tp-opc-txt{text-align:center;font-size:calc(10.5pt * var(--tp-esc-txt,1));margin-bottom:3mm}",
".tp-opc th,.tp-opc td{border-color:var(--tp-destaque)}",
".tp-opc-tot{font-size:calc(12.5pt * var(--tp-esc-txt,1));margin-top:4mm}",
".tp-opc-nota{font-size:calc(9.5pt * var(--tp-esc-txt,1));opacity:.8;font-weight:400}",
".tp-vert .tp-gal{height:44mm}",
".tp-tbl{width:100%;border-collapse:collapse;font-size:calc(11.5pt * var(--tp-esc-txt,1))}",
".tp-tbl th{background:var(--tp-titulo);color:#fff;text-align:left;padding:4mm 4mm;font-weight:600}",
".tp-tbl td{border:1px solid var(--tp-titulo);padding:2.8mm 3.6mm;vertical-align:top}",
".tp-tbl .tp-num{text-align:right;white-space:nowrap}",
".tp-tbl th.tp-num{text-align:right}",
".tp-grupo td{background:rgba(0,0,0,.05);font-weight:600;text-transform:uppercase;font-size:9.5pt;letter-spacing:.06em}",
".tp-qtd{opacity:.7;font-size:10pt}",
".tp-vaziotxt{text-align:center;opacity:.6}",
".tp-total{text-align:center;font-size:calc(14pt * var(--tp-esc-txt,1));margin:7mm 0 0;color:var(--tp-titulo)}",
".tp-pag{text-align:center;font-size:calc(11.5pt * var(--tp-esc-txt,1));margin:0;color:var(--tp-titulo)}",
".tp-marca{font-size:11pt;letter-spacing:.08em;text-transform:uppercase;margin:0 0 3mm;color:var(--tp-titulo)}",
".tp-cel{width:56mm;margin:10mm auto;border:2.4mm solid #1b1b1f;border-radius:7mm;background:#1b1b1f;padding:0;overflow:hidden}",
".tp-cel-tela{position:relative;width:100%;height:96mm;overflow:hidden;border-radius:3mm}",
".tp-contato-img{width:100%;height:100%;object-fit:cover;display:block}",
".tp-contato-livre{width:100%;height:80mm;overflow:hidden;margin:8mm 0}",
".tp-contato-livre .tp-vazio{height:100%}",
".tp-cel-tela .tp-vazio{height:100%}",
".tp-contatos{text-align:center;font-size:calc(12pt * var(--tp-esc-txt,1));line-height:1.7;color:var(--tp-titulo)}",
".tp-fim-txt{position:absolute;left:0;right:0;top:38%;padding:0 14mm;text-align:center}",
".tp-fim-p{font-size:calc(14pt * var(--tp-esc-txt,1));line-height:1.5;margin:0;color:#fff}",
".tp-local{margin-top:14mm}",
".tp-assin{display:flex;gap:12mm;margin-top:20mm;font-size:calc(10.5pt * var(--tp-esc-txt,1));text-align:center}",
".tp-assin>div{flex:1}",
".tp-linha{border-top:1px solid var(--tp-texto);margin-bottom:2mm}",
".tp-orn{position:absolute;pointer-events:none;z-index:0}",
".tp-orn-cheia{inset:0;width:100%;height:100%}",
".tp-orn-canto{right:-12mm;top:-14mm;width:92mm;height:92mm}",
".tp-orn-pe{left:-8mm;bottom:-6mm;width:84mm;height:50mm}",
".tp-pg.tp-com-rodape .tp-orn-pe{bottom:12mm}",
".tp-bg-cor{background:var(--tp-escuro);background-image:linear-gradient(160deg,rgba(255,255,255,.08) 0%,rgba(0,0,0,0) 45%,rgba(0,0,0,.28) 100%)}",
".tp-pg>*:not(.tp-orn):not(.tp-full):not(.tp-rodape){position:relative;z-index:1}",
".tp-com-rodape{padding-bottom:26mm}",
".tp-rodape{position:absolute;left:16mm;right:16mm;bottom:9mm;z-index:1;border-top:1px solid var(--tp-destaque);padding-top:2.5mm;font-size:8.5pt;line-height:1.5;display:flex;flex-wrap:wrap;gap:1mm 5mm;opacity:.92}",
".tp-vert .tp-rodape{left:12mm;right:12mm;bottom:7mm;font-size:8pt}",
".tp-rodape a,.tp-contatos a{color:inherit;text-decoration:none}",
".tp-escura .tp-rodape{border-color:rgba(255,255,255,.5)}",
".tp-serv{display:grid;grid-template-columns:1fr 1fr;gap:5mm;margin:2mm 0 6mm}",
".tp-vert .tp-serv{grid-template-columns:1fr}",
".tp-serv-card{border:1px solid rgba(0,0,0,.12);border-left:3px solid var(--tp-destaque2);padding:4mm 5mm;border-radius:2mm;background:rgba(0,0,0,.02)}",
".tp-escura .tp-serv-card{border-color:rgba(255,255,255,.35);background:rgba(255,255,255,.06)}",
".tp-serv-card b{display:block;font-family:var(--tp-f-tit);font-size:12pt;margin-bottom:1.5mm;color:var(--tp-titulo)}",
".tp-escura .tp-serv-card b{color:#fff}",
".tp-serv-card span{font-size:10.5pt;line-height:1.45;display:block}",
".tp-end{font-size:10.5pt;opacity:.85;margin-top:2mm}",
".tp-wm{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;pointer-events:none;z-index:2;"
+ "font-family:var(--tp-f-tit);font-size:64pt;font-weight:800;letter-spacing:8px;color:rgba(220,38,38,.16);transform:rotate(-28deg)}",
".tp-cheia .tp-wm{color:rgba(255,255,255,.22)}",
".tp-cr{font-size:calc(9pt * var(--tp-esc-txt,1))}",
".tp-cr th,.tp-cr td{padding:2mm 2.4mm}",
".tp-cr th.tp-cr-m{text-align:center;width:11mm;padding:2mm 1mm}",
".tp-cr td.tp-cr-c{text-align:center;padding:1.6mm 1mm;vertical-align:middle;white-space:nowrap}",
".tp-cr .tp-cr-b{display:block;height:2.6mm;border-radius:1.3mm;background:var(--tp-destaque2);min-width:3mm;margin:0 auto}",
".tp-cr .tp-cr-v{display:block;font-size:calc(7.2pt * var(--tp-esc-txt,1));margin-top:.8mm;opacity:.85}",
".tp-cr tfoot td{background:#eef4fa;font-weight:700}",
".tp-escura .tp-cr tfoot td{background:rgba(255,255,255,.1)}",
".tp-vert .tp-cr{font-size:calc(7.6pt * var(--tp-esc-txt,1))}",
".tp-botoes{display:flex;justify-content:center;gap:5mm;margin-top:9mm;flex-wrap:wrap}",
".tp-btn{display:inline-block;padding:3.6mm 7mm;border-radius:2.2mm;background:var(--tp-titulo);color:#fff!important;text-decoration:none!important;font-family:var(--tp-f-tit);font-weight:600;font-size:11pt;letter-spacing:.02em}",
".tp-btn-2{background:var(--tp-destaque2)}",
".tp-pg{letter-spacing:var(--tp-ls,normal)}",
".tp-pg h1,.tp-pg h2,.tp-pg .tp-h1,.tp-pg .tp-h1c,.tp-pg .tp-h2,.tp-pg .tp-vazado{"
+ "text-align:var(--tp-al-tit,inherit);"
+ "text-transform:var(--tp-cx-tit,inherit)}",
".tp-pg .tp-p,.tp-pg p,.tp-pg li,.tp-pg td{"
+ "text-align:var(--tp-al-txt,inherit);"
+ "line-height:calc(var(--tp-lh,1) * 1.5)}",
".tp-pg td.tp-num{text-align:right}",
".tp-pg .tp-rule{display:var(--tp-rg-disp,block);"
+ "height:var(--tp-rg-h,1.4px);"
+ "width:var(--tp-rg-w,100%);"
+ "background:var(--tp-rg-cor,var(--tp-titulo));"
+ "border-top-style:var(--tp-rg-borda,none);"
+ "border-top-width:var(--tp-rg-bw,0);"
+ "border-top-color:var(--tp-rg-cor,var(--tp-titulo))}",
".tp-pg ul{list-style-type:var(--tp-mk,disc)}",
".tp-cc{position:absolute;inset:0;display:flex;flex-direction:column;padding:18mm 16mm;box-sizing:border-box;color:#fff;background-image:linear-gradient(155deg,rgba(0,0,0,.28) 0%,rgba(0,0,0,0) 58%,rgba(255,255,255,.08) 100%)}",
".tp-vert .tp-cc{padding:14mm 12mm}",
".tp-cc-top{min-height:22mm}",
".tp-cc-top .tp-logo{margin-bottom:0}",
".tp-cc-mid{flex:1;display:flex;flex-direction:column;justify-content:center}",
".tp-cc-kicker{letter-spacing:.3em;font-size:calc(10.5pt * var(--tp-esc-txt,1));font-weight:600;color:rgba(255,255,255,.78);text-transform:uppercase}",
".tp-cc-kicker::after{content:'';display:block;width:16mm;height:1.2mm;background:var(--tp-destaque);border-radius:1mm;margin-top:4mm}",
".tp-cc-h1{font-family:var(--tp-f-tit);font-weight:700;font-size:calc(28pt * var(--tp-esc-tit,1));line-height:1.12;letter-spacing:-.01em;margin:6mm 0 3mm;color:#fff}",
".tp-vert .tp-cc-h1{font-size:calc(22pt * var(--tp-esc-tit,1))}",
".tp-cc-obra{font-size:calc(13pt * var(--tp-esc-txt,1));color:rgba(255,255,255,.85)}",
".tp-cc-info{border-top:1px solid rgba(255,255,255,.25);padding-top:5mm;margin-top:6mm}",
".tp-cc-row{display:flex;justify-content:space-between;align-items:baseline;gap:6mm;padding:2.2mm 0;border-bottom:1px solid rgba(255,255,255,.12);font-size:calc(11pt * var(--tp-esc-txt,1))}",
".tp-cc-row:last-child{border-bottom:none}",
".tp-cc-row span{color:rgba(255,255,255,.7)}",
".tp-cc-row b{font-variant-numeric:tabular-nums;text-align:right}",
".tp-cc-row b.tp-cc-valor{font-size:calc(15pt * var(--tp-esc-txt,1));color:#fff}",
".tp-cc-nota{font-weight:400;font-size:9pt;opacity:.8}",
".tp-cc-rod{margin-top:8mm;font-size:8.5pt;line-height:1.5;color:rgba(255,255,255,.7)}",
".tp-h3{font-family:var(--tp-f-tit);font-size:calc(12.5pt * var(--tp-esc-tit,1));font-weight:700;color:var(--tp-titulo);margin:0 0 2.5mm}",
".tp-h3-sec{margin-top:7mm}",
".tp-cols{display:grid;grid-template-columns:1fr 1fr;gap:8mm;margin-top:2mm}",
".tp-vert .tp-cols{grid-template-columns:1fr}",
".tp-bloco{margin:0 0 5mm;padding:3.5mm 4.5mm;border-left:3px solid var(--tp-destaque2);background:rgba(0,0,0,.025)}",
".tp-bloco h3{margin-bottom:1.5mm}",
".tp-bloco p{margin:0;font-size:calc(11.5pt * var(--tp-esc-txt,1))}",
".tp-res td.tp-col-cod,.tp-res th.tp-col-cod,.tp-bdi td.tp-col-cod,.tp-bdi th.tp-col-cod{width:16mm;white-space:nowrap}",
".tp-res tfoot td,.tp-gt tfoot td,.tp-bdi tfoot td{background:#eef4fa;font-weight:700}",
".tp-ana{font-size:calc(9.5pt * var(--tp-esc-txt,1))}",
".tp-ana th,.tp-ana td{padding:2.2mm 2.6mm}",
".tp-gt{font-size:calc(9.5pt * var(--tp-esc-txt,1))}",
".tp-gt th,.tp-gt td{padding:2.2mm 2.6mm}",
".tp-gt th.tp-gt-c,.tp-gt td.tp-gt-c{width:46mm;padding:2.2mm 2mm;vertical-align:middle}",
".tp-gt-trilho{position:relative;display:block;height:3.2mm;background:rgba(0,0,0,.06);border-radius:1.6mm}",
".tp-gt-b{position:absolute;top:0;bottom:0;background:var(--tp-destaque2);border-radius:1.6mm}",
".tp-gt-marco{position:absolute;top:-.6mm;width:4.4mm;height:4.4mm;background:var(--tp-destaque);transform:translateX(-50%) rotate(45deg);border-radius:.6mm}",
".tp-gantt{margin:2mm 0 3mm;padding:1.5mm;border:1px solid #e2e8f0;border-radius:2mm;background:#fff;overflow:hidden}",
".tp-gantt svg{width:100%;height:auto;display:block}",
".tp-comp{font-size:calc(8.6pt * var(--tp-esc-txt,1))}",
".tp-comp th,.tp-comp td{padding:1.6mm 2mm}",
".tp-comp tr.tp-item td{font-weight:600;background:#f8fafc}",
".tp-comp tr.tp-ins td{color:#334155}",
".tp-comp td.tp-ins-d{padding-left:6mm}",
".tp-cod{color:#64748b;font-weight:500;font-size:.9em}",
".tp-cat{display:inline-block;font-size:.8em;line-height:1.5;padding:0 1.2mm;border-radius:1mm;background:#eef2f7;color:#475569;margin-left:1.2mm;vertical-align:middle;white-space:nowrap}",
".tp-wm.tp-wm-emp{font-size:46pt;letter-spacing:4px;color:rgba(15,39,64,.06);transform:rotate(-30deg);z-index:0}",
".tp-escura .tp-wm.tp-wm-emp{color:rgba(255,255,255,.07)}",
".tp-rodape-nome{justify-content:center;border-top-color:var(--tp-titulo);opacity:.75}",
].join("\n");
};
b.auditar = function (za, Aa) {
var Ba = String(za || "");
var Ca = [];
["custo de compra", "custo unit", "margem de", "margem:", "lucro"].forEach(function (Da) {
if (Ba.toLowerCase().indexOf(Da) > -1) Ca.push('a palavra "' + Da + '"');
});
e(Aa).forEach(function (Da) {
var Ea = d(Da);
if (!(Ea > 0)) return;
var Fa = i(Ea);
if (Ba.indexOf(Fa) > -1) Ca.push("o valor " + Fa);
});
return Ca;
};
var sa = {
"Nenhuma por enquanto": 0,
"1 ou 2": 2,
"3 a 5": 5,
"Mais de 5": 9
};
var ta = {
"Sóbrio e técnico": { fonte: "tecnica", ornamento: "", fundoInternas: "claro",
estilo: { corTitulo: "#14304F", corTexto: "#26262A", corDestaque: "#14304F", corDestaque2: "#2E6F9E", corFundoEscuro: "#14304F" } },
"Marcante e visual": { fonte: "impacto", ornamento: "curvas", fundoInternas: "",
estilo: { corTitulo: "#1B2A5B", corTexto: "#2A2A2A", corDestaque: "#B3202E", corDestaque2: "#E08A1E", corFundoEscuro: "#1B2A5B" } },
"Equilibrado": { fonte: "montserrat", ornamento: "curvas", fundoInternas: "claro",
estilo: { corTitulo: "#12395A", corTexto: "#26303A", corDestaque: "#7A6B4E", corDestaque2: "#3F7D22", corFundoEscuro: "#0F2F4A" } }
};
function ua(za) { return "[preencher: " + za + "]"; }
function va(za) {
var Aa = c(za);
if (!Aa) return "";
if (Aa.indexOf("|") > -1) return Aa;
var Ba = Aa.match(/^(.{3,60}?)\s+[—–-]\s+(.+)$/);
if (Ba) return Ba[1].trim() + " | " + Ba[2].trim();
return Aa;
}
b.montarDoRoteiro = function (za) {
var Aa = za || {};
var Ba = c(Aa.ramo), Ca = c(Aa.oQueVende), Da = c(Aa.paraQuem);
var Ea = ta[c(Aa.tom)] || ta["Equilibrado"];
var Fa = sa[c(Aa.quantasFotos)];
if (Fa == null) Fa = 2;
var Ga = /celular/i.test(c(Aa.formato));
var Ha = h(Ca), Ia = h(Aa.diferenciais), Ja = h(Aa.naoPodeFaltar);
var Ka = {};
for (var La in Ea.estilo) if (Object.prototype.hasOwnProperty.call(Ea.estilo, La)) Ka[La] = Ea.estilo[La];
Ka.corFundo = "#FFFFFF";
Ka.textura = "";
Ka.fonte = Ea.fonte;
Ka.formato = Ga ? "vertical" : "a4";
Ka.ornamento = Fa === 0 ? "curvas" : Ea.ornamento;
Ka.rodape = "contatos";
Ka.fundoInternas = Ea.fundoInternas;
Ka.logoEscuro = "clarear";
Ka.marcaDagua = "auto";
var Ma = [], Na = 0;
function Oa(Ra) { Ra.id = "p" + (++Na); Ma.push(Ra); return Ra; }
Oa({ tipo: "capa", titulo: "PROPOSTA", subtitulo: Ga ? "" : "COMERCIAL",
chamada: Ba ? Ba.charAt(0).toUpperCase() + Ba.slice(1) : ua("uma linha sobre o que a empresa faz"),
mostrarCliente: true, mostrarNumero: true, mostrarLogo: true });
var Pa = [];
if (Ba) Pa.push("Trabalhamos com " + Ba + ".");
else Pa.push(ua("o que a empresa faz, em uma frase"));
if (Da) Pa.push("Atendemos " + Da + ".");
if (Ia.length) Pa.push(Ia.join(" "));
else Pa.push(ua("por que o cliente escolhe vocês"));
Oa({ tipo: "sobre", titulo: "QUEM SOMOS", texto: Pa.join("\n"), mostrarLogo: true });
if (Ha.length) {
Oa({ tipo: "servicos", titulo: "O QUE FAZEMOS",
abertura: Da ? "Atendemos " + Da + ", do primeiro contato à entrega." : "",
itens: Ha.map(va).filter(Boolean).join("\n"),
fechamento: Ia.length ? Ia[0] : "" });
}
if (Fa >= 5) Oa({ tipo: "imagens", titulo: "Alguns trabalhos nossos", legenda: "" });
Oa({ tipo: "texto", titulo: "Escopo dos serviços",
abertura: "Os serviços abaixo foram dimensionados a partir das informações fornecidas pelo cliente.",
rotuloLista: "Está incluso:", obsTitulo: "Não está incluso:",
observacao: "", usarComercial: true });
if (Ja.length) {
Oa({ tipo: "condicoes", titulo: "O que você recebe", paragrafos: Ja.join("\n"),
usarPrazo: false, usarGarantia: false });
}
Oa({ tipo: "investimento", titulo: "INVESTIMENTO", colTrabalho: "Serviço", colValor: "Valor",
tituloPagamento: "CONDIÇÕES DE PAGAMENTO", detalhar: true,
tipografia: { escalaTitulo: 90, escalaTexto: 90 } });
Oa({ tipo: "cronograma", titulo: "CRONOGRAMA",
abertura: "Previsão de execução por etapa. O cronograma detalhado é fechado na reunião de início.",
mostrarValores: false });
Oa({ tipo: "condicoes", titulo: "Condições gerais", paragrafos: "", usarPrazo: true, usarGarantia: true });
Oa({ tipo: "assinatura", titulo: "ACEITE DA PROPOSTA",
texto: "A assinatura abaixo formaliza a aprovação do escopo, dos valores e das condições desta proposta.",
mostrarValidade: true, botaoAceite: true });
if (Fa >= 9) Oa({ tipo: "encerramento", frase: "Obrigado pela oportunidade. Estamos à disposição para começar.", mostrarLogo: true });
Oa({ tipo: "contato", titulo: "FALE CONOSCO", usarEmpresa: true,
botaoPlanilha: true, mostrarFoto: Fa >= 2, molduraCelular: Ga });
var Qa = Ba ? ("Proposta — " + Ba.charAt(0).toUpperCase() + Ba.slice(1)) : "Modelo da minha empresa";
return b.modelo({
nome: Qa.length > 60 ? Qa.slice(0, 60) : Qa,
descricao: (Ga ? "Vertical (celular)" : "A4") + " · " + Ma.length + " páginas · montado pelo roteiro",
estilo: Ka, paginas: Ma
});
};
b.doAgente = function (za) {
var Aa = za || {};
var Ba = [];
var Ca = e(Aa.paginas);
var Da = Ca.filter(function (Ha) {
var Ia = c(Ha && Ha.tipo);
if (b.bloco(Ia)) return true;
Ba.push(Ia || "(sem tipo)");
return false;
});
if (!Da.length) return { ok: false, erro: "A estrutura devolvida não tem nenhuma página que este sistema saiba desenhar." };
var Ea = false;
if (!Da.filter(function (Ha) { return c(Ha.tipo) === "investimento"; }).length) {
Da.push({ tipo: "investimento", titulo: "INVESTIMENTO", detalhar: true });
Ea = true;
}
Da.forEach(function (Ha, Ia) { if (!c(Ha.id)) Ha.id = "p" + (Ia + 1); });
var Fa = b.modelo({ nome: Aa.nome, descricao: Aa.descricao, estilo: Aa.estilo, paginas: Da });
var Ga = b.validar(Fa);
if (Ga.length) return { ok: false, erro: Ga[0] };
return { ok: true, modelo: Fa, descartadas: Ba, investimentoCosturado: Ea };
};
b.MARCA_ARQUIVO = "orcapro:modelo-de-proposta";
b.VERSAO_ARQUIVO = 1;
b.paraArquivo = function (za, Aa) {
var Ba = b.modelo(za);
var Ca = {};
(b.slots(Ba) || []).forEach(function (Da) {
var Ea = Aa && Aa[String(Da.numero)];
if (Ea) Ca[String(Da.numero)] = String(Ea);
});
return {
marca: b.MARCA_ARQUIVO,
versao: b.VERSAO_ARQUIVO,
exportadoEm: null,
modelo: {
nome: Ba.nome, descricao: Ba.descricao,
estilo: Ba.estilo, paginas: Ba.paginas,
logo: Ba.logo
},
imagens: Ca
};
};
b.doArquivo = function (za) {
var Aa = za || {};
if (c(Aa.marca) !== b.MARCA_ARQUIVO) {
return { ok: false, erro: "Este arquivo não é um modelo de proposta do OrçaPRO." };
}
if (d(Aa.versao) > b.VERSAO_ARQUIVO) {
return { ok: false, erro: "Este modelo veio de uma versão mais nova do OrçaPRO. Atualize o sistema e tente de novo." };
}
var Ba = Aa.modelo || {};
if (!c(Ba.nome)) return { ok: false, erro: "O arquivo não tem o nome do modelo." };
var Ca = b.modelo({
nome: Ba.nome, descricao: Ba.descricao,
estilo: Ba.estilo, paginas: Ba.paginas, logo: Ba.logo
});
if (!Ca.paginas.length) return { ok: false, erro: "O arquivo não tem nenhuma página." };
var Da = {}, Ea = 0;
var Fa = b.slots(Ca) || [];
Fa.forEach(function (Ga) {
var Ha = (Aa.imagens || {})[String(Ga.numero)];
if (typeof Ha === "string" && /^data:image\/(png|jpe?g|webp|gif);base64,/i.test(Ha)) {
Da[String(Ga.numero)] = Ha; Ea++;
}
});
return { ok: true, modelo: Ca, imagens: Da, nSlots: Fa.length, nFotos: Ea, temLogo: !!Ca.logo };
};
b.nomeLivre = function (za, Aa) {
var Ba = c(za) || "Modelo importado";
var Ca = {};
(Aa || []).forEach(function (Ga) { Ca[c(Ga).toLowerCase()] = 1; });
if (!Ca[Ba.toLowerCase()]) return Ba;
var Da = Ba + " (importado)";
if (!Ca[Da.toLowerCase()]) return Da;
for (var Ea = 2; Ea < 200; Ea++) {
var Fa = Ba + " (importado " + Ea + ")";
if (!Ca[Fa.toLowerCase()]) return Fa;
}
return Ba + " (importado)";
};
b.ESTILO_CORES = ["corTitulo", "corTexto", "corFundo", "corDestaque", "corDestaque2", "corFundoEscuro"];
b.ESTILO_OPCOES = {
fonte: b.FONTES.map(function (za) { return za.id; }),
formato: ["a4", "vertical"],
textura: b.TEXTURAS.map(function (za) { return za.id; }),
ornamento: ["", "curvas"],
rodape: ["", "contatos", "nome"],
fundoInternas: ["", "claro"],
logoEscuro: ["", "clarear", "pastilha"],
marcaDagua: ["", "auto"],
marcaDaguaEmpresa: ["", "nome"],
numerarSecoes: ["", "sim"]
};
var wa = {
corTitulo: "Cor dos títulos e tabelas", corTexto: "Cor do texto", corFundo: "Cor do fundo", corDestaque: "Cor de destaque",
corDestaque2: "2ª cor de destaque", corFundoEscuro: "Cor das páginas escuras", fonte: "Letra", formato: "Formato do papel",
textura: "Textura de fundo", ornamento: "Traços da marca", rodape: "Rodapé", fundoInternas: "Páginas internas",
logoEscuro: "Logo nas páginas escuras", marcaDagua: "Carimbo de vencida", marcaDaguaEmpresa: "Marca d'água da empresa",
numerarSecoes: "Numeração das seções"
};
var xa = {
formato: { a4: "A4", vertical: "vertical (celular)" }, ornamento: { "": "sem", curvas: "curvas" },
rodape: { "": "sem", contatos: "contatos da empresa", nome: "nome da empresa" }, fundoInternas: { "": "escopo e condições em página escura", claro: "todas claras" },
logoEscuro: { "": "como ele é", clarear: "branco", pastilha: "sobre pastilha branca" }, marcaDagua: { "": "nunca", auto: "quando vencer" },
marcaDaguaEmpresa: { "": "sem", nome: "nome da empresa" }, numerarSecoes: { "": "sem número", sim: "numeradas" }
};
function ya(za, Aa) {
if (za === "fonte") return b.fonte(Aa).nome.split(" — ")[0];
if (za === "textura") { var Ba = r(b.TEXTURAS, Aa); return Ba ? Ba.nome : Aa; }
var Ca = xa[za];
return (Ca && Ca[Aa] !== undefined) ? Ca[Aa] : (c(Aa) || "sem");
}
b.catalogoParaIA = function () {
return {
blocos: b.BLOCOS.map(function (za) {
return {
tipo: za.tipo, nome: za.nome, resumo: za.resumo, imagens: za.imagens,
campos: za.campos.map(function (Aa) {
var Ba = { id: Aa.id, nome: Aa.nome, tipo: Aa.tipo || "texto" };
if (Aa.tipo === "lista") Ba.opcoes = e(Aa.opcoes).map(function (Ca) { return { id: Ca[0], nome: Ca[1] }; });
if (Aa.padrao !== undefined && Aa.padrao !== "") Ba.padrao = Aa.padrao;
if (Aa.dica) Ba.dica = Aa.dica;
return Ba;
})
};
}),
estilo: {
cores: b.ESTILO_CORES.map(function (za) { return { id: za, nome: wa[za] }; }),
opcoes: Object.keys(b.ESTILO_OPCOES).map(function (za) {
return { id: za, nome: wa[za], valores: b.ESTILO_OPCOES[za].map(function (Aa) { return { id: Aa, nome: ya(za, Aa) }; }) };
})
}
};
};
b.paraIA = function (za) {
var Aa = b.modelo(za);
return {
nome: Aa.nome, descricao: Aa.descricao, estilo: Aa.estilo,
paginas: Aa.paginas.map(function (Ba) {
var Ca = b.bloco(Ba.tipo), Da = { id: Ba.id, tipo: Ba.tipo };
Ca.campos.forEach(function (Ea) { Da[Ea.id] = Ba[Ea.id]; });
return Da;
})
};
};
b.ajustadoPelaIA = function (za, Aa) {
var Ba = b.modelo(za);
var Ca = Aa || {};
var Da = (Ca.modelo && typeof Ca.modelo === "object") ? Ca.modelo : Ca;
var Ea = e(Da.paginas);
if (!Ea.length) return { ok: false, erro: "A IA não devolveu as páginas do modelo." };
var Fa = [], Ga = {};
Ba.paginas.forEach(function (Ta) { Ga[Ta.id] = Ta; });
var Ha = {};
var Ia = [];
Ea.forEach(function (Ta, Ua) {
var Va = c(Ta && Ta.tipo);
var Wa = b.bloco(Va);
if (!Wa) { Fa.push(Va || "(sem tipo)"); return; }
var Xa = { tipo: Va };
Wa.campos.forEach(function (_a) { if (Ta[_a.id] !== undefined) Xa[_a.id] = Ta[_a.id]; });
var Ya = c(Ta.id);
if (!Ya || Ha[Ya]) Ya = "pg" + (Ua + 1) + "n";
Ha[Ya] = 1;
Xa.id = Ya;
var Za = Ga[Ya];
if (Za && Za.tipo === Va) { Xa.tipografia = Za.tipografia; Xa.formas = Za.formas; }
Ia.push(Xa);
});
if (!Ia.length) return { ok: false, erro: "A estrutura devolvida não tem nenhuma página que este sistema saiba desenhar." };
var Ja = false;
if (!Ia.some(function (Ta) { return Ta.tipo === "investimento"; })) {
var Ka = Ba.paginas.filter(function (Ta) { return Ta.tipo === "investimento"; })[0];
Ia.push(Ka ? JSON.parse(JSON.stringify(Ka)) : { id: "pginv", tipo: "investimento", titulo: "INVESTIMENTO", detalhar: true });
Ja = true;
}
var La = {};
for (var Ma in Ba.estilo) if (Object.prototype.hasOwnProperty.call(Ba.estilo, Ma)) La[Ma] = Ba.estilo[Ma];
var Na = (Da.estilo && typeof Da.estilo === "object") ? Da.estilo : {};
Object.keys(Na).forEach(function (Ta) {
var Ua = c(Na[Ta]);
if (b.ESTILO_CORES.indexOf(Ta) > -1) { if (/^#[0-9a-fA-F]{6}$/.test(Ua)) La[Ta] = Ua.toUpperCase(); return; }
var Va = b.ESTILO_OPCOES[Ta];
if (Va && Va.indexOf(Ua) > -1) La[Ta] = Ua;
});
var Oa = c(Da.nome) || Ba.nome;
if (Oa.length > 60) Oa = Oa.slice(0, 60);
var Pa = (Da.descricao !== undefined) ? c(Da.descricao) : Ba.descricao;
if (Pa !== Ba.descricao && Pa.length > 200) Pa = Pa.slice(0, 200);
var Qa = b.modelo({ nome: Oa, descricao: Pa, estilo: La, paginas: Ia });
var Ra = b.modelo({
nome: Oa, descricao: Pa, estilo: La, paginas: Ia,
logo: Ba.logo,
imagens: b.remapear(Ba, Qa),
imagensOrig: b.remapear({ estilo: Ba.estilo, paginas: Ba.paginas, imagens: Ba.imagensOrig }, Qa)
});
var Sa = b.validar(Ra);
if (Sa.length) return { ok: false, erro: Sa[0] };
return { ok: true, modelo: Ra, mudancas: b.diferencas(Ba, Ra), descartadas: Fa, investimentoCosturado: Ja };
};
b.diferencas = function (za, Aa) {
var Ba = b.modelo(za), Ca = b.modelo(Aa), Da = [];
function Ea(La) { var Ma = c(La).replace(/\s+/g, " "); return Ma.length > 60 ? Ma.slice(0, 57) + "…" : Ma; }
function Fa(La, Ma) {
if (La.tipo === "sim_nao") return Ma ? "sim" : "não";
if (La.tipo === "lista") { var Na = e(La.opcoes).filter(function (Oa) { return Oa[0] === Ma; })[0]; return Na ? Na[1] : c(Ma); }
return c(Ma) ? '"' + Ea(Ma) + '"' : "(vazio)";
}
if (Ba.nome !== Ca.nome) Da.push("Nome: " + Ba.nome + " → " + Ca.nome);
if (Ba.descricao !== Ca.descricao) Da.push("Descrição: " + (Ea(Ba.descricao) || "(vazia)") + " → " + (Ea(Ca.descricao) || "(vazia)"));
Object.keys(Ca.estilo).forEach(function (La) {
if (Ba.estilo[La] === Ca.estilo[La]) return;
var Ma = wa[La] || La;
if (b.ESTILO_CORES.indexOf(La) > -1) Da.push(Ma + ": " + (Ba.estilo[La] || "—") + " → " + (Ca.estilo[La] || "—"));
else Da.push(Ma + ": " + ya(La, Ba.estilo[La]) + " → " + ya(La, Ca.estilo[La]));
});
var Ga = {}, Ha = {};
Ba.paginas.forEach(function (La, Ma) { Ga[La.id] = Ma; });
Ca.paginas.forEach(function (La, Ma) { Ha[La.id] = Ma; });
Ba.paginas.forEach(function (La) {
var Ma = Ca.paginas[Ha[La.id]];
if (!Ma || Ma.tipo !== La.tipo) { Da.push("Página removida: " + b.bloco(La.tipo).nome + (c(La.titulo) ? " (" + Ea(La.titulo) + ")" : "")); return; }
});
Ca.paginas.forEach(function (La, Ma) {
var Na = Ba.paginas[Ga[La.id]];
var Oa = b.bloco(La.tipo);
if (!Na || Na.tipo !== La.tipo) { Da.push("Página nova (" + (Ma + 1) + "ª): " + Oa.nome + (c(La.titulo) ? " (" + Ea(La.titulo) + ")" : "")); return; }
Oa.campos.forEach(function (Pa) {
if (Na[Pa.id] === La[Pa.id]) return;
Da.push(Oa.nome + " › " + Pa.nome + ": " + Fa(Pa, Na[Pa.id]) + " → " + Fa(Pa, La[Pa.id]));
});
});
var Ia = Ca.paginas.filter(function (La) { return Ga[La.id] !== undefined && Ba.paginas[Ga[La.id]].tipo === La.tipo; });
var Ja = Ia.map(function (La) { return Ga[La.id]; });
var Ka = Ja.some(function (La, Ma) { return Ma > 0 && La < Ja[Ma - 1]; });
if (Ka) Da.push("Ordem das páginas alterada: " + Ia.map(function (La) { return b.bloco(La.tipo).nome; }).join(" → "));
return Da;
};
a.PropTpl = b;
if (typeof module !== "undefined" && module.exports) module.exports = b;
})(typeof window !== "undefined" ? window : this);
