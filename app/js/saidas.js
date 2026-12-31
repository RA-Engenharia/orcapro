/*RA:c943d98b9d3a843744499432022a9a13:ea70e40d41f1d1ca81a499d172e55a3a*/
(function (a) {
"use strict";
var b = "orcapro:saidas:semeados:v1:";
var c = "orcapro:tela:motor:v1";
function d(K) { return String(K == null ? "" : K); }
function e(K) { return JSON.parse(JSON.stringify(K)); }
function f(K, L) { return K.indexOf(L) >= 0; }
var g = [
{ id: "capa", rotulo: "Capa", grupo: "Apresentação", aplica: ["proposta"], desc: "Folha de rosto do documento." },
{ id: "carta", rotulo: "Carta-proposta", grupo: "Apresentação", aplica: ["pacote", "excel"], desc: "Carta à comissão, com valor, prazo, validade e assinaturas." },
{ id: "resumo", rotulo: "Resumo do orçamento", grupo: "Apresentação", aplica: ["proposta", "excel"], desc: "Valor total e dados da obra em uma página." },
{ id: "resumoEtapas", rotulo: "Resumo por etapa", grupo: "Apresentação", aplica: ["pacote", "proposta", "excel"], desc: "Uma linha por etapa, com o peso de cada uma no total." },
{ id: "sintetico", rotulo: "Planilha sintética", grupo: "Planilha", aplica: ["pacote", "ref", "excel"], desc: "Itens, unidades, quantidades e preços." },
{ id: "analitico", rotulo: "Planilha analítica (composições)", grupo: "Planilha", aplica: ["pacote", "ref", "excel"], desc: "Insumos e coeficientes de cada composição." },
{ id: "custosItem", rotulo: "Custo por item (MO, material e equipamento)", grupo: "Planilha", aplica: ["pacote"], desc: "Quebra do custo direto de cada item por categoria." },
{ id: "composicoesProprias", rotulo: "Composições próprias", grupo: "Planilha", aplica: ["pacote"], desc: "Composições montadas fora das bases oficiais." },
{ id: "auxiliares", rotulo: "Composições auxiliares", grupo: "Planilha", aplica: ["pacote"], desc: "Composições que entram dentro de outras." },
{ id: "quantitativos", rotulo: "Quantitativos e insumos", grupo: "Planilha", aplica: ["pacote", "excel"], desc: "Lista de insumos com quantidade total." },
{ id: "consumoInsumos", rotulo: "Consumo de insumos por serviço", grupo: "Planilha", aplica: ["pacote"], desc: "Quanto de cada insumo cada serviço consome (coeficiente x quantidade). Antes saía junto com os quantitativos." },
{ id: "memoriaCalculo", rotulo: "Memória de cálculo", grupo: "Planilha", aplica: ["ref", "excel"], desc: "Como cada quantidade foi medida." },
{ id: "curvaAbc", rotulo: "Curva ABC", grupo: "Análises", aplica: ["pacote", "ref", "excel"], desc: "Serviços e insumos ordenados pelo peso no custo." },
{ id: "cronograma", rotulo: "Cronograma físico-financeiro", grupo: "Análises", aplica: ["pacote", "ref", "excel", "proposta"], desc: "Desembolso e avanço mês a mês." },
{ id: "bdi", rotulo: "BDI detalhado", grupo: "Preço", aplica: ["pacote", "ref"], desc: "Composição do BDI parcela a parcela." },
{ id: "bdiOculto", rotulo: "BDI embutido (sem mostrar a taxa)", grupo: "Preço", aplica: ["proposta"], desc: "O preço sai fechado, sem a taxa de BDI à vista. Não combina com o BDI detalhado." },
{ id: "encargos", rotulo: "Encargos sociais", grupo: "Preço", aplica: ["pacote", "ref"], desc: "Tabela de encargos (desonerado e não desonerado)." },
{ id: "cotacoes", rotulo: "Mapa de cotações", grupo: "Preço", aplica: ["ref"], desc: "Pesquisa de preço dos itens sem base oficial." },
{ id: "custoM2", rotulo: "Custo por m²", grupo: "Análises", aplica: ["excel"], desc: "Custo total, por etapa e por m² construído (a área vem do orçamento)." },
{ id: "equipamentos", rotulo: "Equipamentos com horas", grupo: "Planilha", aplica: ["excel"], desc: "Equipamentos da obra com horas de uso e custo." },
{ id: "criterioMedicao", rotulo: "Critério de medição por item", grupo: "Planilha", aplica: ["excel"], desc: "Como cada item é medido e pago (unidade e critério)." },
{ id: "seguranca", rotulo: "Segurança do trabalho (NR-18/35/10)", grupo: "Conformidade", aplica: ["excel"], desc: "Texto-padrão de segurança, editável no modelo." },
{ id: "rateio", rotulo: "Rateio por unidade", grupo: "Análises", aplica: ["excel"], desc: "Valor por unidade pela fração ideal ou em partes iguais." },
{ id: "comparativo", rotulo: "Comparativo de opções", grupo: "Análises", aplica: ["excel"], desc: "Etapas opcionais lado a lado: com e sem cada uma." },
{ id: "desembolso", rotulo: "Desembolso mensal", grupo: "Análises", aplica: ["excel"], desc: "Parcela de cada mês, para a assembleia e o caixa." },
{ id: "imprevistos", rotulo: "Verba de imprevistos", grupo: "Preço", aplica: ["excel"], desc: "Reserva destacada para o que só aparece com a obra aberta." },
{ id: "opcionais", rotulo: "Opcionais com subtotal", grupo: "Preço", aplica: ["excel"], desc: "Itens opcionais separados do preço-base, cada um com seu subtotal." },
{ id: "fotosReferencia", rotulo: "Fotos de referência", grupo: "Proposta", aplica: ["proposta"], desc: "Imagens de obras e ambientes parecidos." },
{ id: "incluso", rotulo: "Incluso e excluso", grupo: "Proposta", aplica: ["proposta", "excel"], desc: "O que o preço cobre e o que fica de fora." },
{ id: "premissas", rotulo: "Premissas", grupo: "Proposta", aplica: ["proposta", "excel"], desc: "As condições em que o preço vale." },
{ id: "condicoesPagamento", rotulo: "Condições de pagamento", grupo: "Proposta", aplica: ["proposta", "excel"], desc: "Forma, parcelas e medição." },
{ id: "garantias", rotulo: "Garantias", grupo: "Proposta", aplica: ["proposta"], desc: "Prazos de garantia do serviço e dos materiais." },
{ id: "conferencia", rotulo: "Conferência da proposta (preço × teto)", grupo: "Conformidade", aplica: ["excel"], desc: "Preço global contra o teto do edital, itens obrigatórios e regra de arredondamento." },
{ id: "declaracoes", rotulo: "Declarações", grupo: "Conformidade", aplica: ["ref"], desc: "Declarações do responsável pelo orçamento." },
{ id: "pendencias", rotulo: "Pendências e pontos a conferir", grupo: "Conformidade", aplica: ["ref"], desc: "O que ainda falta preencher ou conferir." }
];
var h = g.map(function (K) { return K.id; });
function i(K, L, M) { return { id: K, rotulo: L, padrao: M }; }
var j = [
{
id: "prefeitura", nome: "Prefeitura / órgão público", formato: { pdf: true, xlsx: true }, cronoEstilo: "oficial",
desc: "Orçamento de referência no padrão do órgão: planilhas completas, BDI e encargos detalhados, cronograma físico-financeiro e declarações. Sem apresentação comercial.",
secoes: ["resumoEtapas", "sintetico", "analitico", "composicoesProprias", "auxiliares", "quantitativos", "memoriaCalculo", "curvaAbc", "cronograma", "bdi", "encargos", "cotacoes", "declaracoes", "pendencias"],
parametros: [
i("dataBase", "Data-base dos preços", "Preços referidos à data-base {data-base}, conforme a base de referência indicada em cada item."),
i("encargos", "Regime de encargos sociais", "Encargos sociais apresentados nos regimes desonerado e não desonerado; o regime adotado nesta planilha é o {regime}."),
i("cronograma", "Cronograma físico-financeiro", "O cronograma físico-financeiro distribui o valor de cada etapa pelo prazo de execução de {prazo}."),
i("declaracoes", "Declaração do responsável", "Declaro que os quantitativos e preços desta planilha foram elaborados com base nos projetos e nas bases de referência indicadas, e que o BDI adotado está discriminado em planilha própria.")
]
},
{
id: "edital", nome: "Proposta para edital (licitação)", formato: { pdf: true, xlsx: true }, cronoEstilo: "oficial",
desc: "Pacote do licitante: carta-proposta com validade, prazo e representante, planilhas sintética e analítica, curva ABC e cronograma.",
secoes: ["carta", "resumoEtapas", "sintetico", "analitico", "composicoesProprias", "auxiliares", "curvaAbc", "cronograma", "bdi", "encargos", "conferencia"],
parametros: [
i("validade", "Validade da proposta", "A presente proposta tem validade de {validade} dias, contados da data de abertura da sessão."),
i("prazo", "Prazo de execução", "Os serviços serão executados no prazo de {prazo}, contado da emissão da ordem de serviço."),
i("representante", "Representante da empresa", "A proposta é assinada pelo representante legal da empresa, {representante}, com poderes para firmá-la."),
i("arredondamento", "Regra de arredondamento", "Os preços unitários e totais seguem o critério do edital: {criterio-arredondamento}, aplicado igualmente a todos os itens.")
]
},
{
id: "residencial", nome: "Obra residencial", formato: { pdf: true, xlsx: true }, cronoEstilo: "simples",
desc: "Proposta para morador ou construtor de casa: capa, escopo incluso e excluso, resumo por etapa, pagamento por etapa e garantias. O BDI vai embutido no preço.",
secoes: ["capa", "resumo", "resumoEtapas", "sintetico", "cronograma", "bdiOculto", "fotosReferencia", "incluso", "premissas", "condicoesPagamento", "garantias"],
parametros: [
i("pagamento", "Pagamento por etapa", "O pagamento é feito por etapa concluída e medida, conforme o cronograma, em até {dias-pagamento} dias após cada medição."),
i("garantia", "Garantias", "Garantia de {garantia-solidez} para solidez e segurança da obra e de {garantia-acabamentos} para acabamentos e instalações, contados da entrega, sem prejuízo dos prazos previstos em lei."),
i("excluso", "O que não está incluso", "Não estão inclusos projetos, taxas e licenças de órgãos públicos, ligações definitivas de água, energia e esgoto, e mobiliário, salvo se descritos no escopo.")
]
},
{
id: "comercial", nome: "Obra comercial (loja, escritório, restaurante)", formato: { pdf: true, xlsx: true }, cronoEstilo: "gantt",
desc: "Como a residencial, com o horário de execução e o cuidado com o funcionamento do estabelecimento durante a obra.",
secoes: ["capa", "resumo", "resumoEtapas", "sintetico", "custoM2", "cronograma", "bdiOculto", "fotosReferencia", "incluso", "premissas", "condicoesPagamento", "garantias"],
parametros: [
i("horario", "Horário de execução", "Os serviços serão executados em {horario}, de forma a reduzir o impacto sobre o funcionamento do estabelecimento."),
i("interferencia", "Interferência no funcionamento", "Serviços que gerem ruído, poeira ou interrupção de energia e água serão previamente combinados com o responsável pelo estabelecimento, com antecedência mínima de {antecedencia} dias."),
i("pagamento", "Pagamento por etapa", "O pagamento é feito por etapa concluída e medida, em até {dias-pagamento} dias após cada medição."),
i("garantia", "Garantias", "Garantia de {garantia-solidez} para solidez e segurança da obra e de {garantia-acabamentos} para acabamentos e instalações, contados da entrega.")
]
},
{
id: "industrial", nome: "Obra industrial", formato: { pdf: true, xlsx: true }, cronoEstilo: "gantt",
desc: "Proposta para planta industrial: normas de segurança (NR-18, NR-35, NR-10), ART, paradas programadas e medição por boletim.",
secoes: ["capa", "resumo", "resumoEtapas", "sintetico", "criterioMedicao", "equipamentos", "seguranca", "cronograma", "bdiOculto", "incluso", "premissas", "condicoesPagamento", "garantias"],
parametros: [
i("seguranca", "Segurança do trabalho", "Os serviços seguem a NR-18 (condições e meio ambiente de trabalho na indústria da construção), a NR-35 (trabalho em altura) e a NR-10 (segurança em instalações e serviços em eletricidade), com treinamentos e documentos exigidos em dia antes do início."),
i("art", "ART / RRT", "A responsabilidade técnica pelos serviços é registrada em ART ou RRT, emitida antes do início da obra."),
i("paradas", "Paradas programadas", "Serviços que dependem de parada da produção só começam na janela de parada programada informada pelo contratante, com plano de trabalho aprovado antes."),
i("medicao", "Medição por boletim", "A medição é mensal, por boletim de medição conferido pela fiscalização do contratante; a fatura é emitida após a aprovação do boletim.")
]
},
{
id: "condominio", nome: "Condomínio", formato: { pdf: true, xlsx: true }, cronoEstilo: "simples",
desc: "Proposta para síndico e assembleia: escopo, aprovação em assembleia, rateio por unidade e aviso aos moradores.",
secoes: ["capa", "resumo", "resumoEtapas", "sintetico", "rateio", "comparativo", "desembolso", "cronograma", "bdiOculto", "incluso", "premissas", "condicoesPagamento", "garantias"],
parametros: [
i("assembleia", "Aprovação em assembleia", "A contratação depende de aprovação em assembleia, na forma da convenção do condomínio. Esta proposta tem validade de {validade} dias para que a assembleia seja realizada."),
i("rateio", "Rateio por unidade", "O valor total pode ser apresentado dividido por unidade, conforme a fração ideal ou o critério definido pela assembleia: {criterio-rateio}."),
i("aviso", "Aviso aos moradores", "Antes de cada etapa que afete as áreas comuns, a contratada fornece o texto do aviso aos moradores, com a data, o horário e o que muda no uso do prédio."),
i("pagamento", "Pagamento por etapa", "O pagamento é feito por etapa concluída e medida, em até {dias-pagamento} dias após cada medição.")
]
},
{
id: "reforma", nome: "Reforma", formato: { pdf: true, xlsx: true }, cronoEstilo: "simples",
desc: "Proposta de reforma: visita técnica antes do preço fechado e reserva para imprevistos, que só aparecem quando a obra abre.",
secoes: ["capa", "resumo", "resumoEtapas", "sintetico", "imprevistos", "opcionais", "cronograma", "bdiOculto", "fotosReferencia", "incluso", "premissas", "condicoesPagamento", "garantias"],
parametros: [
i("visita", "Visita técnica", "O preço foi elaborado com base na visita técnica feita em {data-visita}. Condições que a visita não permitiu ver podem alterar o escopo e o valor."),
i("imprevistos", "Imprevistos", "Imprevistos que só aparecem com a demolição ou a abertura de paredes e forros (instalações ocultas, estrutura, umidade) são informados ao contratante antes de qualquer serviço adicional, com orçamento à parte."),
i("pagamento", "Pagamento por etapa", "O pagamento é feito por etapa concluída e medida, em até {dias-pagamento} dias após cada medição."),
i("garantia", "Garantias", "Garantia de {garantia-solidez} para solidez e segurança dos serviços estruturais e de {garantia-acabamentos} para acabamentos e instalações, contados da entrega.")
]
}
];
function k() { return e(g); }
function l() { return j.map(function (K) { return { id: K.id, nome: K.nome, desc: K.desc }; }); }
function m(K) {
for (var L = 0; L < j.length; L++) if (j[L].id === K) return e(j[L]);
return null;
}
function n(K, L) {
var M = m(K);
if (!M) return null;
L = L || {};
var N = {};
h.forEach(function (T) { N[T] = f(M.secoes, T); });
var O = L.secoes || {};
Object.keys(O).forEach(function (T) { N[T] = O[T]; });
var P = { pdf: !!M.formato.pdf, xlsx: !!M.formato.xlsx };
if (L.formato) {
if (L.formato.pdf !== undefined) P.pdf = L.formato.pdf;
if (L.formato.xlsx !== undefined) P.xlsx = L.formato.xlsx;
}
var Q = {};
M.parametros.forEach(function (T) { Q[T.id] = T.padrao; });
var R = L.textos || {};
Object.keys(R).forEach(function (T) { Q[T] = R[T]; });
var S = L.estiloCronograma != null ? L.estiloCronograma : M.cronoEstilo;
return { perfil: M.id, secoes: N, formato: P, textos: Q, estiloCronograma: S };
}
function o(K) {
if (!K) return {};
return { secoes: p(K), perfil: K.perfil, estiloCronograma: K.estiloCronograma, textos: e(K.textos || {}), ligadas: e(K.secoes || {}) };
}
function p(K) {
var L = {};
if (!K || !K.secoes) return L;
h.forEach(function (M) { if (K.secoes[M] === false) L[M] = false; });
return L;
}
var q = [
[/\d{2}\.?\d{3}\.?\d{3}\/?\d{4}-?\d{2}/, "CNPJ"],
[/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/, "e-mail"],
[/\(?\b\d{2}\)?[\s.-]?9?\d{4}[\s.-]\d{4}\b/, "telefone"]
];
function r(K) {
for (var L = 0; L < q.length; L++) if (q[L][0].test(d(K))) return q[L][1];
return "";
}
function s(K) {
var L = [], M = [];
if (!K || typeof K !== "object") return { ok: false, erros: ["Escolha vazia."], avisos: [] };
var N = m(K.perfil);
if (!N) L.push("Perfil desconhecido: " + d(K.perfil) + ".");
var O = K.secoes;
if (!O || typeof O !== "object") { L.push("Faltam as seções."); O = {}; }
Object.keys(O).forEach(function (S) {
if (!f(h, S)) L.push("Seção desconhecida: " + S + ".");
else if (typeof O[S] !== "boolean") L.push("A seção " + S + " precisa ser verdadeiro ou falso.");
});
if (!h.some(function (S) { return O[S] === true; })) L.push("Nenhuma seção ligada: o documento sairia vazio.");
if (O.bdi === true && O.bdiOculto === true) L.push("BDI detalhado e BDI embutido não podem estar ligados juntos: um mostra a taxa, o outro a esconde.");
if (K.estiloCronograma != null && K.estiloCronograma !== "" && !f(["oficial", "simples", "gantt"], K.estiloCronograma)) L.push("Estilo de cronograma desconhecido: " + d(K.estiloCronograma) + ".");
var P = K.formato;
if (!P || typeof P !== "object") L.push("Faltam os formatos.");
else if (!P.pdf && !P.xlsx) L.push("Escolha ao menos um formato (PDF ou Excel).");
var Q = K.textos || {}, R = N ? N.parametros.map(function (S) { return S.id; }) : null;
Object.keys(Q).forEach(function (S) {
if (R && !f(R, S)) M.push("Texto sem parâmetro correspondente neste perfil: " + S + ".");
if (typeof Q[S] !== "string") { L.push("O texto " + S + " precisa ser texto."); return; }
var T = r(Q[S]);
if (T) L.push("O texto \"" + S + "\" parece ter " + T + ". O modelo não leva dado de cliente: ele entra na hora de gerar, vindo do orçamento.");
});
if (O.sintetico === false && O.analitico === true) M.push("A analítica está ligada e a sintética desligada: o leitor fica sem a visão resumida.");
return { ok: L.length === 0, erros: L, avisos: M };
}
var t = null;
function u(K) { t = K || null; }
function v() { return (t && t.store) || a.Store || null; }
function w() {
if (t && t.empresaId !== undefined) return t.empresaId;
try { return a.Auth && a.Auth.empresaId ? a.Auth.empresaId() : "default"; } catch (K) { return "default"; }
}
function x() {
var K = v();
if (!K || !K.lerPrefs) return { prefs: {}, lista: [], ok: false };
var L = K.lerPrefs(w()) || {};
return { prefs: L, lista: Array.isArray(L.saidasModelos) ? L.saidasModelos : [], ok: true };
}
function y(K, L) {
var M = v();
if (!M || !M.salvarPrefs) return false;
K.prefs.saidasModelos = L;
M.salvarPrefs(w(), K.prefs);
return true;
}
function z(K) {
return d(K).toLowerCase().normalize ? d(K).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") : d(K).toLowerCase().replace(/[^a-z0-9]+/g, "-");
}
function A() { return e(x().lista); }
function B(K) {
var L = x().lista;
for (var M = 0; M < L.length; M++) if (L[M].id === K) return e(L[M]);
return null;
}
function C(K, L, M) {
var N = d(K).replace(/\s+/g, " ").trim();
if (!N) return { ok: false, erros: ["Dê um nome ao modelo."] };
if (N.length > 60) return { ok: false, erros: ["O nome do modelo tem no máximo 60 caracteres."] };
var O = s(L);
if (!O.ok) return { ok: false, erros: O.erros };
var P = x();
if (!P.ok) return { ok: false, erros: ["Não há onde gravar o modelo neste momento."] };
var Q = "m-" + z(N);
if (Q === "m-") return { ok: false, erros: ["O nome precisa ter letras ou números."] };
var R = { id: Q, nome: N, perfil: L.perfil, escolha: e(L) };
if (M) R.base = M;
var S = P.lista.filter(function (T) { return T.id !== Q; });
S.push(R);
y(P, S);
return { ok: true, id: Q, erros: [] };
}
function D() {
var K = x(); if (!K.ok || !K.prefs.saidasAtivo) return null;
var L = B(K.prefs.saidasAtivo);
return L ? L.escolha : null;
}
function E() { var K = x(); return K.ok ? d(K.prefs.saidasAtivo) : ""; }
function F(K) {
var L = x(); if (!L.ok) return false;
if (K && !B(K)) return false;
var M = v(); if (!M || !M.salvarPrefs) return false;
L.prefs.saidasAtivo = K || "";
M.salvarPrefs(w(), L.prefs);
return true;
}
function G(K) {
var L = x();
if (L.ok && L.prefs.saidasAtivo === K) { L.prefs.saidasAtivo = ""; }
var M = L.lista.filter(function (N) { return N.id !== K; });
if (M.length === L.lista.length) return false;
return y(L, M);
}
function H() {
var K = x();
if (!K.ok) return 0;
var L = b + d(w()), M = {};
try { M = JSON.parse(a.localStorage.getItem(L) || "{}") || {}; } catch (Q) { M = {}; }
var N = {};
K.lista.forEach(function (Q) { if (Q.base) N[Q.base] = 1; });
var O = K.lista.slice(), P = 0;
j.forEach(function (Q) {
if (N[Q.id] || M[Q.id]) return;
var R = "m-modelo-" + Q.id;
if (O.some(function (S) { return S.id === R; })) return;
O.push({ id: R, nome: "Modelo — " + Q.nome, perfil: Q.id, escolha: n(Q.id), base: Q.id });
M[Q.id] = 1; P++;
});
if (P) {
y(K, O);
try { a.localStorage.setItem(L, JSON.stringify(M)); } catch (Q) {}
}
return P;
}
function I() {
try { return !!(a.localStorage && a.localStorage.getItem(c)); } catch (K) { return false; }
}
var J = {
secoes: k, perfis: l, perfil: m, escolha: n, secoesParaGerador: p, opcoesGerador: o, validar: s, dadoDeCliente: r,
ativo: D, ativoId: E, definirAtivo: F, meus: A, carregarMeu: B, salvarMeu: C, excluirMeu: G, semearPerfis: H,
previaLigada: I, usar: u, IDS: h.slice()
};
a.Saidas = J;
if (typeof module !== "undefined" && module.exports) module.exports = J;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
