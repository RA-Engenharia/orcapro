/*RA:8f2c5ce5a366fb0d78281ae7cc889b9b:db91a2687d9e476ab66ea4b7c55c18c6*/
(function (a) {
"use strict";
var b = "demo-ot-";
function c() { return (typeof Auth !== "undefined" && Auth.empresaId) ? Auth.empresaId() : "local"; }
function d(l) { return (l < 10 ? "0" : "") + l; }
function e(l) { return l.getFullYear() + "-" + d(l.getMonth() + 1) + "-" + d(l.getDate()); }
function f(l, m) { var n = new Date(l.getTime()); n.setDate(n.getDate() + m); return n; }
function g(l) { var m = new Date(l.getTime()); m.setDate(m.getDate() - ((m.getDay() + 6) % 7)); m.setHours(0, 0, 0, 0); return m; }
function h(l) {
var m = f(new Date(), -l);
while (m.getDay() === 0 || m.getDay() === 6) m = f(m, -1);
return m;
}
function i(l, m) {
var n = Store.salvar(c(), l, m);
if (n == null) throw new Error("Sem espaço no armazenamento do navegador (" + l + ") — faça um backup/limpeza e tente de novo.");
return n;
}
function j(l, m) {
try {
var n = document.createElement("canvas"); n.width = 480; n.height = 320;
var o = n.getContext("2d");
var p = o.createLinearGradient(0, 0, 0, 320);
p.addColorStop(0, m || "#8fa8bd"); p.addColorStop(1, "#3f5a72");
o.fillStyle = p; o.fillRect(0, 0, 480, 320);
o.fillStyle = "rgba(255,255,255,.25)";
for (var q = 0; q < 6; q++) o.fillRect(30 + q * 75, 150 - (q % 3) * 18, 52, 170);
o.fillStyle = "#0f2740"; o.fillRect(0, 258, 480, 62);
o.fillStyle = "#ffffff"; o.font = "bold 20px Segoe UI, sans-serif";
o.fillText("OBRA TESTE ORÇAPRO", 16, 284);
o.font = "13px Segoe UI, sans-serif"; o.fillText(l, 16, 306);
return n.toDataURL("image/jpeg", 0.5);
} catch (r) { return ""; }
}
var k = {
existe: function () { return !!Store.obter(c(), "obras", b + "obra"); },
criar: function () {
if (typeof a.LastPlanner === "undefined" || typeof a.Orcamento === "undefined") {
throw new Error("Módulos ainda carregando — tente de novo em instantes.");
}
var l = this.planoDeRemocao().mantem;
if (l.length) {
throw new Error("Você editou " + l.length + " registro(s) que vieram da demonstração (" +
l.slice(0, 3).map(function (S) { return S.rot; }).join(", ") +
(l.length > 3 ? "…" : "") + "). Recriar a demonstração escreveria por cima deles. " +
"Remova a demonstração primeiro (os editados ficam) ou apague-os à mão.");
}
this._criouAlgo = true;
this.remover({ apagarMexidos: true });
var m = new Date();
var n = g(f(m, -70));
var o = b + "obra";
var p = a.LastPlanner;
var q = p.chaveSemana(m);
var r = function (S) { return p.chaveSemana(f(new Date(q + "T00:00:00"), S * 7)); };
i("clientes", {
id: b + "cli", nome: "Construtora Horizonte Ltda", tipo: "PJ",
doc: "12.345.678/0001-90", ie: "003.456.789.0012", telefone: "(34) 99123-4567",
email: "contato@horizonteconstrutora.com.br", endereco: "Av. Brasil, 1200 — Centro",
cidade: "Uberlândia", uf: "MG", cep: "38400-000", status: "ativo", origem: "indicacao",
obs: "Cliente da OBRA TESTE ORÇAPRO (dados de demonstração)."
});
i("fornecedores", { id: b + "for1", nome: "Depósito São José", categoria: "material", tipo: "PJ", doc: "98.765.432/0001-10", ie: "", telefone: "(34) 3212-4455", email: "vendas@depositosaojose.com.br", contato: "Sr. Antônio", endereco: "Rua das Indústrias, 85", cidade: "Uberlândia", uf: "MG", status: "homologado", produtos: "Cimento, areia, brita, blocos, argamassa", obs: "" });
i("fornecedores", { id: b + "for2", nome: "Concreteira Forte", categoria: "material", tipo: "PJ", doc: "11.222.333/0001-44", ie: "", telefone: "(34) 3230-7788", email: "comercial@concreteiraforte.com.br", contato: "Fernanda", endereco: "Rod. BR-050, km 78", cidade: "Uberlândia", uf: "MG", status: "ativo", produtos: "Concreto usinado FCK 25/30/35", obs: "" });
i("fornecedores", { id: b + "for3", nome: "LocaMáquinas Equipamentos", categoria: "locacao", tipo: "PJ", doc: "55.666.777/0001-88", ie: "", telefone: "(34) 3216-9900", email: "locacao@locamaquinas.com.br", contato: "Paulo", endereco: "Av. dos Contornos, 400", cidade: "Uberlândia", uf: "MG", status: "ativo", produtos: "Andaimes, betoneiras, escoras, geradores", obs: "" });
i("colaboradores", { id: b + "col1", nome: "José Carlos Mendes", funcao: "Mestre de obras", tipoContrato: "clt", cpf: "111.222.333-44", telefone: "(34) 99811-1111", remuneracao: 4200, unidadeRem: "mensal", admissao: e(f(n, -30)), obraId: o, status: "ativo" });
i("colaboradores", { id: b + "col2", nome: "Rosivaldo Ferreira", funcao: "Pedreiro", tipoContrato: "diarista", cpf: "222.333.444-55", telefone: "(34) 99822-2222", remuneracao: 166, unidadeRem: "diaria", admissao: e(n), obraId: o, status: "ativo" });
i("colaboradores", { id: b + "col3", nome: "Marcos Paulo Lima", funcao: "Pedreiro", tipoContrato: "diarista", cpf: "333.444.555-66", telefone: "(34) 99833-3333", remuneracao: 166, unidadeRem: "diaria", admissao: e(n), obraId: o, status: "ativo" });
i("colaboradores", { id: b + "col4", nome: "Ana Beatriz Souza", funcao: "Servente", tipoContrato: "diarista", cpf: "444.555.666-77", telefone: "(34) 99844-4444", remuneracao: 120, unidadeRem: "diaria", admissao: e(f(n, 7)), obraId: o, status: "ativo" });
i("colaboradores", { id: b + "col5", nome: "Eng. Carla Rodrigues", funcao: "Engenheira civil", tipoContrato: "clt", cpf: "555.666.777-88", telefone: "(34) 99855-5555", remuneracao: 8500, unidadeRem: "mensal", admissao: e(f(n, -60)), obraId: o, status: "ativo" });
var s = Orcamento.novo({ nome: "OBRA TESTE ORÇAPRO — Residência 180 m²", cliente: "Construtora Horizonte Ltda", obra: "OBRA TESTE ORÇAPRO" });
s.id = b + "orc";
s.cliente = { nome: "Construtora Horizonte Ltda", doc: "12.345.678/0001-90", contato: "contato@horizonteconstrutora.com.br" };
s.obra = { nome: "OBRA TESTE ORÇAPRO", local: "Rua dos Ipês, 250 — Jardim Karaíba, Uberlândia/MG", regime: "Empreitada" };
var t = function (S) { Orcamento.addEtapa(s, S); return s.etapas[s.etapas.length - 1]; };
var u = function (S, T, U, V, W, X) {
var Y = (typeof Sinapi !== "undefined" && Sinapi.obter) ? Sinapi.obter(T) : null;
var Z = Y
? { codigo: String(Y.codigo), descricao: Y.descricao, unidade: Y.unidade || "un", custoUnitario: Util.num(Y.custoUnitario), custoMO: Util.num(Y.custoMO), custoMAT: Util.num(Y.custoMAT), custoEQ: Util.num(Y.custoEQ) }
: { codigo: "", descricao: V, unidade: W, custoUnitario: X, custoMO: 0, custoMAT: 0, custoEQ: 0 };
Orcamento.addItem(s, S.id, Z, U);
};
var v = function (S, T, U, V, W, X, Y) {
Orcamento.addItem(s, S.id, { codigo: "", descricao: T, unidade: U, custoUnitario: V + W + X, custoMO: V, custoMAT: W, custoEQ: X }, Y);
};
var w = t("Serviços Preliminares");
u(w, "99059", 180, "Locação convencional da obra com gabarito", "m2", 7.3);
v(w, "Instalação provisória de canteiro (água/energia/tapume)", "un", 1200, 2300, 0, 1);
var x = t("Fundações");
u(x, "96523", 42, "Escavação manual para sapatas", "m3", 58.4);
v(x, "Concreto magro para lastro (preparo em obra)", "m3", 92, 388, 15, 6);
u(x, "94965", 28, "Concreto FCK 25 MPa preparo mecânico", "m3", 608);
var y = t("Estrutura");
v(y, "Concretagem de pilares e vigas FCK 30 (com bomba)", "m3", 132, 498, 30, 34);
u(y, "92917", 2800, "Armação de estruturas de concreto armado", "kg", 9.2);
v(y, "Forma de madeira para estrutura (3 reaproveitamentos)", "m2", 28, 34, 0, 310);
var z = t("Alvenaria e Vedações");
u(z, "103355", 420, "Alvenaria de vedação em blocos cerâmicos", "m2", 62.8);
u(z, "87905", 780, "Chapisco em alvenaria", "m2", 6.4);
u(z, "87775", 780, "Emboço/massa única em argamassa 1:2:8", "m2", 24.2);
var A = t("Instalações");
v(A, "Instalações elétricas — ponto completo (tubulação+fiação+dispositivo)", "un", 68, 74, 0, 96);
v(A, "Instalações hidrossanitárias — ponto de água/esgoto completo", "un", 82, 96, 0, 54);
var B = t("Acabamentos");
u(B, "87263", 180, "Revestimento cerâmico para piso", "m2", 68.5);
u(B, "88489", 920, "Pintura látex acrílica, duas demãos", "m2", 16);
try { Store.desenterrar(c(), "orcamentos", [s.id]); } catch (S) {}
if (Store.salvarOrcamento(c(), s) == null) {
var C = Store.ultimaRecusa;
if (C && C.tipo === "corrompido") throw new Error("A lista de orçamentos deste aparelho está ilegível (arquivo corrompido) — nada foi gravado por cima. Restaure o backup (💾) antes de criar a demonstração.");
if (C) throw new Error("O orçamento da demonstração foi alterado em outra janela (ou em outro aparelho) enquanto ela era recriada — nada foi gravado por cima. Feche a outra janela e tente de novo.");
throw new Error("Sem espaço no armazenamento do navegador (orçamento) — faça um backup/limpeza e tente de novo.");
}
var D = Math.round(Orcamento.totais(s).precoVenda);
i("obras", {
id: o, nome: "OBRA TESTE ORÇAPRO", clienteId: b + "cli", clienteNome: "Construtora Horizonte Ltda",
tipo: "residencial", fase: "estrutura", status: "andamento", valor: D,
local: "Rua dos Ipês, 250 — Jardim Karaíba, Uberlândia/MG",
inicio: e(n), termino: e(f(n, 240)),
areaConstruida: 180, areaTerreno: 360, orcamentoId: b + "orc",
obs: "Obra de DEMONSTRAÇÃO do OrçaPRO — todos os módulos alimentados. Remova pelo Painel quando quiser."
});
i("contratos", {
id: b + "con", numero: "CT-" + m.getFullYear() + "-OT1", status: "ativo",
clienteId: b + "cli", clienteNome: "Construtora Horizonte Ltda", obraId: o,
tipo: "empreitada_global", regime: "direta", valor: D, formaPgto: "medicao_retencao",
dataAssinatura: e(f(n, -7)), inicio: e(n), termino: e(f(n, 240)),
orcamentoId: b + "orc", descricao: "Execução completa de residência unifamiliar de 180 m² conforme orçamento ORÇAPRO vinculado.",
rtContratada: "Eng. Carla Rodrigues", creaContratada: "CREA-MG 123456/D", artContratada: "BR20260000001",
garantiaServicos: 60, tipoGarantia: "caucao", multaAtraso: 0.1, clausulasEspeciais: ""
});
var E = Math.round(D * 0.18);
i("medicoes", {
id: b + "med1", numero: "01ª", status: "paga", obraId: o, contratoId: b + "con",
orcamentoId: null, itens: null,
periodoInicio: e(n), periodoFim: e(f(n, 28)),
percentual: 18, valor: E, retencao: 5,
descricao: "Serviços preliminares e fundações concluídas.",
aprovadoPor: "Eng. Carla Rodrigues", aprovadoEm: e(f(n, 30)), dataPgto: e(f(n, 35))
});
i("medicoes", {
id: b + "med2", numero: "02ª", status: "pendente", obraId: o, contratoId: b + "con",
orcamentoId: null, itens: null,
periodoInicio: e(f(n, 29)), periodoFim: e(h(2)),
percentual: 14, valor: Math.round(D * 0.14), retencao: 5,
descricao: "Estrutura do pavimento térreo e início da alvenaria."
});
var F = [
{ id: b + "lp1", titulo: "Concretar sapatas do bloco A", responsavel: "Equipe estrutura", frente: "Fundações", semana: r(-2), comprometida: true, status: "feito", causa: "", concluidaEm: r(-2), restricoes: [] },
{ id: b + "lp2", titulo: "Impermeabilizar baldrames", responsavel: "Rosivaldo Ferreira", frente: "Fundações", semana: r(-2), comprometida: true, status: "feito", causa: "", concluidaEm: r(-2), restricoes: [] },
{ id: b + "lp3", titulo: "Montar armadura dos pilares P1–P8", responsavel: "Equipe estrutura", frente: "Estrutura", semana: r(-2), comprometida: true, status: "naofeito", causa: "Material", restricoes: [] },
{ id: b + "lp4", titulo: "Montar armadura dos pilares P1–P8 (replanejada)", responsavel: "Equipe estrutura", frente: "Estrutura", semana: r(-1), comprometida: true, status: "feito", causa: "", concluidaEm: r(-1), restricoes: [] },
{ id: b + "lp5", titulo: "Formas dos pilares do térreo", responsavel: "Marcos Paulo Lima", frente: "Estrutura", semana: r(-1), comprometida: true, status: "feito", causa: "", concluidaEm: r(-1), restricoes: [] },
{ id: b + "lp6", titulo: "Concretar pilares P1–P8", responsavel: "Equipe estrutura", frente: "Estrutura", semana: r(-1), comprometida: true, status: "naofeito", causa: "Clima", restricoes: [] },
{ id: b + "lp7", titulo: "Locar alvenaria do térreo", responsavel: "José Carlos Mendes", frente: "Alvenaria", semana: r(-1), comprometida: true, status: "feito", causa: "", concluidaEm: r(-1), restricoes: [] },
{ id: b + "lp8", titulo: "Concretar pilares P1–P8 (replanejada)", responsavel: "Equipe estrutura", frente: "Estrutura", semana: q, comprometida: true, status: "feito", causa: "", concluidaEm: e(h(1)), concluidaVia: "rdo", restricoes: [] },
{ id: b + "lp9", titulo: "Formas e escoramento das vigas do térreo", responsavel: "Marcos Paulo Lima", frente: "Estrutura", semana: q, comprometida: true, status: "afazer", causa: "", restricoes: [] },
{ id: b + "lp10", titulo: "Alvenaria do térreo — panos 1 a 4", responsavel: "Rosivaldo Ferreira", frente: "Alvenaria", semana: q, comprometida: true, status: "afazer", causa: "", restricoes: [] },
{ id: b + "lp11", titulo: "Chapisco das paredes externas", responsavel: "Ana Beatriz Souza", frente: "Alvenaria", semana: q, comprometida: false, status: "afazer", causa: "", restricoes: [] },
{ id: b + "lp12", titulo: "Instalações elétricas — infra da laje", responsavel: "Equipe elétrica", frente: "Instalações", semana: q, comprometida: false, status: "afazer", causa: "", restricoes: [{ id: "r-demo-1", tipo: "Material", descricao: "Eletrodutos ainda não entregues (Depósito São José)", prazo: e(f(m, 2)), removida: false }] },
{ id: b + "lp13", titulo: "Concretar laje do térreo", responsavel: "Equipe estrutura", frente: "Estrutura", semana: r(1), comprometida: false, status: "afazer", causa: "", restricoes: [] },
{ id: b + "lp14", titulo: "Alvenaria do pavimento superior", responsavel: "Rosivaldo Ferreira", frente: "Alvenaria", semana: r(2), comprometida: false, status: "afazer", causa: "", restricoes: [{ id: "r-demo-2", tipo: "Mão de obra", descricao: "Contratar 1 pedreiro adicional", prazo: e(f(m, 9)), removida: false }] },
{ id: b + "lp15", titulo: "Contramarcos e vergas", responsavel: "Marcos Paulo Lima", frente: "Alvenaria", semana: r(2), comprometida: false, status: "afazer", causa: "", restricoes: [] }
];
F.forEach(function (S) { S.obraId = o; i("lp_tarefas", S); });
i("tarefas", { id: b + "tar1", titulo: "Renovar seguro de responsabilidade civil da obra", responsavelId: b + "col5", obraId: o, prazo: e(f(m, -3)), prioridade: "alta", status: "afazer", descricao: "Apólice vence esta semana.", concluidaEm: "" });
i("tarefas", { id: b + "tar2", titulo: "Cotar caçamba de entulho", responsavelId: b + "col1", obraId: o, prazo: e(f(m, 4)), prioridade: "normal", status: "fazendo", descricao: "", concluidaEm: "" });
i("tarefas", { id: b + "tar3", titulo: "Agendar visita do cliente à obra", responsavelId: b + "col5", obraId: o, prazo: e(f(m, 7)), prioridade: "normal", status: "afazer", descricao: "Mostrar avanço da estrutura.", concluidaEm: "" });
i("tarefas", { id: b + "tar4", titulo: "Enviar ART de execução ao CREA", responsavelId: b + "col5", obraId: o, prazo: e(f(m, -20)), prioridade: "urgente", status: "feita", descricao: "", concluidaEm: e(f(m, -18)) });
var G = j("Concretagem dos pilares — bloco A", "#7d94a8");
var H = j("Armação das vigas do térreo", "#9a8f7d");
var I = j("Alvenaria do térreo — pano 2", "#8aa78d");
var J = [
{ n: 1, at: h(6), atv: "Montagem das formas dos pilares P1–P8. Conferência de prumo e travamento.", oc: "Sem ocorrências.", ed: 7, ei: 2, eq: "Serra circular, prumo a laser", fotos: [] },
{ n: 2, at: h(4), atv: "Armação dos pilares concluída. Início da montagem do escoramento das vigas.", oc: "Sem ocorrências.", ed: 8, ei: 2, eq: "Policorte, andaimes", fotos: H ? [{ d: H, leg: "Armação das vigas do térreo" }] : [] },
{ n: 3, at: h(3), atv: "Chuva forte pela manhã — serviços externos suspensos até 10h. À tarde, preparação para concretagem.", oc: "Chuva forte das 7h às 10h — frente externa paralisada (2h30 de improdutividade).", ed: 8, ei: 2, eq: "Bomba de concreto agendada", fotos: [] },
{ n: 4, at: h(1), atv: "Concretagem dos pilares P1–P8 com concreto usinado FCK 30 (Concreteira Forte). Cura iniciada.", oc: "Sem ocorrências.", ed: 9, ei: 2, eq: "Bomba lança, vibradores", lp: b + "lp8", fotos: G ? [{ d: G, leg: "Concretagem dos pilares — bloco A" }] : [] },
{ n: 5, at: h(0), atv: "Início da alvenaria do térreo (panos 1 e 2). Marcação da primeira fiada conferida pelo mestre.", oc: "Sem ocorrências.", ed: 8, ei: 2, eq: "Betoneira 400L, nível a laser", fotos: I ? [{ d: I, leg: "Alvenaria do térreo — pano 2" }] : [] }
];
var K = {
1: [{ pid: "p1", numero: "1.1", descricao: "Forma de pilar", etapa: "Estrutura", unidade: "m2",
qtdPrevista: 320, qtdExecutada: 48,
producao: [{ colaboradorId: b + "col2", nome: "Rosivaldo Ferreira", qtd: 28 },
{ colaboradorId: b + "col3", nome: "Marcos Paulo Lima", qtd: 20 }] }],
2: [{ pid: "p1", numero: "1.1", descricao: "Forma de pilar", etapa: "Estrutura", unidade: "m2",
qtdPrevista: 320, qtdExecutada: 52,
producao: [{ colaboradorId: b + "col2", nome: "Rosivaldo Ferreira", qtd: 30 },
{ colaboradorId: b + "col3", nome: "Marcos Paulo Lima", qtd: 22 }] }],
4: [{ pid: "p2", numero: "1.2", descricao: "Concretagem de pilar", etapa: "Estrutura", unidade: "m3",
qtdPrevista: 34, qtdExecutada: 12.5, producao: [] }],
5: [{ pid: "p3", numero: "2.1", descricao: "Alvenaria de bloco cerâmico", etapa: "Alvenaria", unidade: "m2",
qtdPrevista: 610, qtdExecutada: 36,
producao: [{ colaboradorId: b + "col2", nome: "Rosivaldo Ferreira", qtd: 21 }] }]
};
J.forEach(function (S) {
i("rdo", {
id: b + "rdo" + S.n, numero: "RDO-" + ("0000" + S.n).slice(-4),
data: e(S.at), status: "finalizado", obraId: o, obraNome: "OBRA TESTE ORÇAPRO",
atividadesItens: K[S.n] || [],
climaManha: S.n === 3 ? "chuva_forte" : "ensolarado", climaTarde: S.n === 3 ? "nublado" : "ensolarado",
condicao: S.n === 3 ? "parcial" : "praticavel",
efetivoDireto: S.ed, efetivoIndireto: S.ei, terceiros: S.n === 4 ? "Equipe da concreteira (3)" : "",
atividades: S.atv, ocorrencias: S.oc, equipamentos: S.eq,
responsavel: "Eng. Carla Rodrigues", autor: "José Carlos Mendes", lpTarefaId: S.lp || "", fotos: S.fotos
});
});
var L = m.getFullYear();
i("requisicoes", {
id: b + "req1", numero: "REQ-" + L + "-OT1", data: e(h(5)), obraId: o,
solicitante: "José Carlos Mendes", prioridade: "alta", status: "comprada", observacoes: "Material da alvenaria do térreo.",
itens: [
{ codigo: "", descricao: "Bloco cerâmico 14x19x39", unidade: "un", quantidade: 4200, precoRef: 2.35, categoria: "MAT", fonte: "" },
{ codigo: "", descricao: "Argamassa de assentamento", unidade: "sc", quantidade: 90, precoRef: 14.5, categoria: "MAT", fonte: "" }
],
descricao: "Bloco cerâmico 14x19x39 (+1 item)", valorEstimado: 4200 * 2.35 + 90 * 14.5,
quantidade: 4200, unidade: "un",
aprovadoPor: "Eng. Carla Rodrigues", aprovadoEm: e(h(4))
});
i("cotacoes", {
id: b + "cot1", numero: "COT-" + L + "-OT1", data: e(h(4)), obraId: o,
requisicaoId: b + "req1", descricao: "Materiais da alvenaria do térreo", status: "concluida", cenario: "unico",
itens: [
{ codigo: "", descricao: "Bloco cerâmico 14x19x39", unidade: "un", quantidade: 4200, precoRef: 2.35 },
{ codigo: "", descricao: "Argamassa de assentamento", unidade: "sc", quantidade: 90, precoRef: 14.5 }
],
fornecedores: [
{ fornecedorId: b + "for1", nome: "Depósito São José", frete: 0, prazoDias: 3, condPgto: "28 dias", precos: { "0": 2.28, "1": 13.9 } },
{ fornecedorId: null, nome: "Casa do Construtor UDI", frete: 180, prazoDias: 2, condPgto: "à vista", precos: { "0": 2.41, "1": 13.5 } }
]
});
i("compras", {
id: b + "com1", numero: "PC-" + L + "-OT1", fornecedorId: b + "for1", fornecedorNome: "Depósito São José",
obraId: o, descricao: "Bloco cerâmico 14x19x39 (4.200 un) + argamassa (90 sc) — alvenaria do térreo",
valor: Math.round(4200 * 2.28 + 90 * 13.9), categoria: "material", formaPgto: "parcelado",
data: e(h(3)), previsaoEntrega: e(h(1)), obs: "", status: "recebido",
itens: [
{ codigo: "", descricao: "Bloco cerâmico 14x19x39", unidade: "un", quantidade: 4200, precoRef: 2.28 },
{ codigo: "", descricao: "Argamassa de assentamento", unidade: "sc", quantidade: 90, precoRef: 13.9 }
],
requisicaoId: b + "req1", cotacaoId: b + "cot1",
aprovadoPor: "Eng. Carla Rodrigues", aprovadoEm: e(h(3)), dataRecebimento: e(h(1))
});
i("compras", {
id: b + "com2", numero: "PC-" + L + "-OT2", fornecedorId: b + "for2", fornecedorNome: "Concreteira Forte",
obraId: o, descricao: "Concreto usinado FCK 30 — laje do térreo (12 m³)", valor: 12 * 620,
categoria: "material", formaPgto: "avista", data: e(h(1)), previsaoEntrega: e(f(m, 6)),
obs: "Agendar bomba.", status: "aprovado", aprovadoPor: "Eng. Carla Rodrigues", aprovadoEm: e(h(1))
});
i("compras", {
id: b + "com3", numero: "PC-" + L + "-OT3", fornecedorId: b + "for3", fornecedorNome: "LocaMáquinas Equipamentos",
obraId: o, descricao: "Locação de escoras metálicas (200 un × 45 dias)", valor: 3600,
categoria: "locacao", formaPgto: "parcelado", data: e(h(0)), previsaoEntrega: "", obs: "", status: "cotacao"
});
i("estoque", { id: b + "est1", nome: "Cimento CP-II 50 kg", categoria: "cimento", unidade: "sc", saldo: 46, estoqueMin: 30, custoUnit: 32.9, obraId: o, localizacao: "Depósito da obra", obs: "" });
i("estoque", { id: b + "est2", nome: "Bloco cerâmico 14x19x39", categoria: "outros", unidade: "un", saldo: 3100, estoqueMin: 500, custoUnit: 2.28, obraId: o, localizacao: "Pátio", obs: "" });
i("estoque", { id: b + "est3", nome: "Vergalhão CA-50 10mm", categoria: "aco", unidade: "br", saldo: 18, estoqueMin: 40, custoUnit: 58.7, obraId: o, localizacao: "Baia coberta", obs: "Repor antes da laje." });
i("estoque", { id: b + "est4", nome: "Capacete classe B", categoria: "epi", unidade: "un", saldo: 12, estoqueMin: 6, custoUnit: 25.9, obraId: o, localizacao: "Almoxarifado", obs: "" });
i("estoque_mov", { id: b + "mov1", itemId: b + "est2", itemNome: "Bloco cerâmico 14x19x39", tipo: "entrada", qtd: 4200, custoUnit: 2.28, data: e(h(1)), obraId: o });
i("estoque_mov", { id: b + "mov2", itemId: b + "est2", itemNome: "Bloco cerâmico 14x19x39", tipo: "saida", qtd: 1100, custoUnit: 2.28, data: e(h(0)), obraId: o });
i("epi", {
id: b + "epi1", numero: "EPI-" + L + "-OT1", data: e(h(6)), colaboradorId: b + "col2",
colaboradorNome: "Rosivaldo Ferreira", colaboradorFuncao: "Pedreiro", colaboradorCpf: "222.333.444-55",
obraId: o, observacoes: "Kit de admissão na frente de alvenaria.",
itens: [
{ epiId: "demo", nome: "Capacete classe B", ca: "31469", validade: e(f(m, 400)), quantidade: 1, valorUnit: 25.9 },
{ epiId: "demo", nome: "Luva de raspa", ca: "29895", validade: e(f(m, 45)), quantidade: 2, valorUnit: 12.5 },
{ epiId: "demo", nome: "Botina de segurança", ca: "27810", validade: e(f(m, 500)), quantidade: 1, valorUnit: 89.9 }
],
valorTotal: 25.9 + 2 * 12.5 + 89.9
});
i("epi", {
id: b + "epi2", numero: "EPI-" + L + "-OT2", data: e(h(2)), colaboradorId: b + "col4",
colaboradorNome: "Ana Beatriz Souza", colaboradorFuncao: "Servente", colaboradorCpf: "444.555.666-77",
obraId: o, observacoes: "",
itens: [
{ epiId: "demo", nome: "Óculos de proteção incolor", ca: "34082", validade: e(f(m, 30)), quantidade: 1, valorUnit: 9.9 },
{ epiId: "demo", nome: "Protetor auricular plug", ca: "5674", validade: e(f(m, 200)), quantidade: 1, valorUnit: 3.5 }
],
valorTotal: 9.9 + 3.5
});
var M = m.getFullYear() + "-" + d(m.getMonth() + 1);
i("ponto", { id: b + "pon1", competencia: M, colaboradorId: b + "col1", colaboradorNome: "José Carlos Mendes", obraId: o, dias: 22, faltas: 0, horasExtras: 6, valor: 4200, status: "aberto", obs: "" });
i("ponto", { id: b + "pon2", competencia: M, colaboradorId: b + "col5", colaboradorNome: "Eng. Carla Rodrigues", obraId: o, dias: 22, faltas: 1, horasExtras: 0, valor: 8500, status: "aberto", obs: "" });
i("faltas", { id: b + "fal1", colaboradorId: b + "col3", colaboradorNome: "Marcos Paulo Lima", data: e(f(new Date(q + "T00:00:00"), 2)), motivo: "injustificada" });
i("faltas", { id: b + "fal2", colaboradorId: b + "col5", colaboradorNome: "Eng. Carla Rodrigues", data: e(h(4)), motivo: "atestado" });
i("faltas", { id: b + "fal3", colaboradorId: b + "col4", colaboradorNome: "Ana Beatriz Souza", data: e(h(6)), motivo: "folga" });
i("folha", { id: b + "fol1", competencia: M, colaboradorId: b + "col1", obraId: o, salarioBase: 4200, encargosPct: 68, horasExtras: 180, descontos: 0, status: "lancada", custoTotal: Math.round(4200 + 4200 * 0.68 + 180) });
i("folha", { id: b + "fol2", competencia: M, colaboradorId: b + "col5", obraId: o, salarioBase: 8500, encargosPct: 68, horasExtras: 0, descontos: 0, status: "aberta", custoTotal: Math.round(8500 * 1.68) });
var N = { seg: 166, ter: 166, qua: 166, qui: 166, sex: 166 };
i("fs_lancamentos", { id: b + "fs1", semana: q, obraId: o, colaboradorId: b + "col2", nome: "Rosivaldo Ferreira", funcao: "Pedreiro", favorecido: "Rosivaldo Ferreira", chavePix: "34998222222", tipo: "diaria", dias: N, faltas: [], he: 80, valor: 0, obs: "", usarValor: false });
i("fs_lancamentos", { id: b + "fs2", semana: q, obraId: o, colaboradorId: b + "col3", nome: "Marcos Paulo Lima", funcao: "Pedreiro", favorecido: "Marcos Paulo Lima", chavePix: "34998333333", tipo: "diaria", dias: { seg: 166, ter: 166, qui: 166, sex: 166 }, faltas: ["qua"], he: 0, valor: 0, obs: "Falta qua (injustificada).", usarValor: false });
i("fs_lancamentos", { id: b + "fs3", semana: q, obraId: o, colaboradorId: b + "col4", nome: "Ana Beatriz Souza", funcao: "Servente", favorecido: "Ana Beatriz Souza", chavePix: "34998444444", tipo: "diaria", dias: { seg: 120, ter: 120, qua: 120, qui: 120, sex: 120 }, faltas: [], he: 0, valor: 0, obs: "", usarValor: false });
i("fs_lancamentos", { id: b + "fs4", semana: q, obraId: o, colaboradorId: "", nome: "Gesso & Cia (empreita)", funcao: "Gesseiro", favorecido: "Gesso & Cia", chavePix: "gesso@pix.com.br", tipo: "empreita", dias: {}, faltas: [], he: 0, valor: 1450, obs: "Forro do escritório do canteiro.", usarValor: false });
i("fs_pagamentos", { id: b + "fsp1", semana: q, favKey: "ROSIVALDO FERREIRA|34998222222", pago: true, em: new Date().toISOString(), valor: 166 * 5 + 80, obras: [o] });
i("frota", { id: b + "fro1", nome: "Caminhão Mercedes Atego", tipo: "caminhao", placa: "RTZ-2B47", modelo: "Mercedes-Benz Atego 1719", ano: "2019", posse: "proprio", valor: 285000, status: "em_uso", obraId: o, km: 148230, obs: "" });
i("frota", { id: b + "fro2", nome: "Betoneira 400L", tipo: "equipamento", placa: "PAT-BET01", modelo: "CSM 400L", ano: "2022", posse: "proprio", valor: 4800, status: "em_uso", obraId: o, km: 0, obs: "" });
i("frota_mov", { id: b + "fmv1", frotaId: b + "fro1", frotaNome: "Caminhão Mercedes Atego", tipo: "combustivel", valor: 620, km: 148230, data: e(h(2)), obraId: o, descricao: "Diesel S10 — 200 L" });
i("frota_mov", { id: b + "fmv2", frotaId: b + "fro2", frotaNome: "Betoneira 400L", tipo: "manutencao", valor: 260, km: 0, data: e(h(4)), obraId: o, descricao: "Troca de correia e revisão" });
i("patrimonio", { id: b + "pat1", descricao: "Notebook Dell Latitude (engenharia)", categoria: "informatica", numeroPatrimonio: "PAT-OT01", valorAquisicao: 6800, dataAquisicao: e(f(m, -730)), depreciacaoAnual: 20, estado: "bom", obraId: "", localizacao: "Escritório central", obs: "" });
i("patrimonio", { id: b + "pat2", descricao: "Andaime fachadeiro 60 m²", categoria: "equipamento", numeroPatrimonio: "PAT-OT02", valorAquisicao: 14500, dataAquisicao: e(f(m, -365)), depreciacaoAnual: 10, estado: "bom", obraId: o, localizacao: "OBRA TESTE ORÇAPRO", obs: "" });
var O = x.id, P = y.id, Q = z.id;
var R = [
{ id: b + "fin1", data: e(f(n, 2)), tipo: "receita", desc: "Entrada do contrato CT-" + L + "-OT1 (20%)", categoria: "obra", valor: Math.round(D * 0.2), status: "pago", fornecedor: "Construtora Horizonte Ltda", contratoId: b + "con" },
{ id: b + "fin2", data: e(f(n, 35)), tipo: "receita", desc: "Medição 01ª — líquido (retenção 5%)", categoria: "medicao", valor: Math.round(E * 0.95), status: "pago", fornecedor: "Construtora Horizonte Ltda", contratoId: b + "con", docTipo: "MED", docId: b + "med1", docNumero: "01ª" },
{ id: b + "fin3", data: e(h(1)), tipo: "despesa", desc: "PC-" + L + "-OT1 — blocos e argamassa (Depósito São José)", categoria: "material", valor: Math.round(4200 * 2.28 + 90 * 13.9), status: "pendente", fornecedor: "Depósito São José", formaPgto: "parcelado", docTipo: "PC", docId: b + "com1", docNumero: "PC-" + L + "-OT1" },
{ id: b + "fin4", data: e(f(n, 20)), tipo: "despesa", desc: "Concreto usinado FCK 25 — fundações", categoria: "material", valor: 17360, status: "pago", fornecedor: "Concreteira Forte", etapaId: O },
{ id: b + "fin10", data: e(f(n, 12)), tipo: "despesa", desc: "Escavação e empreiteiro de fundações", categoria: "mao_obra", valor: 14800, status: "pago", fornecedor: "", etapaId: O },
{ id: b + "fin11", data: e(f(n, 34)), tipo: "despesa", desc: "Aço CA-50 — vergalhões da estrutura", categoria: "material", valor: 24900, status: "pago", fornecedor: "Depósito São José", etapaId: P },
{ id: b + "fin12", data: e(f(n, 45)), tipo: "despesa", desc: "Empreiteiro de estrutura (formas e concretagem)", categoria: "mao_obra", valor: 29800, status: "pago", fornecedor: "", etapaId: P },
{ id: b + "fin13", data: e(f(n, 40)), tipo: "despesa", desc: "Locação de escoras e formas metálicas", categoria: "equipamento", valor: 6400, status: "pago", fornecedor: "LocaMáquinas Equipamentos", etapaId: P },
{ id: b + "fin14", data: e(h(2)), tipo: "despesa", desc: "Blocos e argamassa — 1ª remessa alvenaria", categoria: "material", valor: 12600, status: "pago", fornecedor: "Depósito São José", etapaId: Q },
{ id: b + "fin5", data: e(h(1)), tipo: "despesa", desc: "Folha " + M + " — José Carlos Mendes (encargos)", categoria: "mao_obra", valor: Math.round(4200 + 4200 * 0.68 + 180), status: "pago", fornecedor: "", docTipo: "FOL", docId: b + "fol1", docNumero: M },
{ id: b + "fin6", data: e(h(2)), tipo: "despesa", desc: "Combustível - Caminhão Mercedes Atego", categoria: "equipamento", valor: 620, status: "pago", fornecedor: "Caminhão Mercedes Atego", docTipo: "FRT", docId: b + "fmv1", docNumero: "" },
{ id: b + "fin7", data: e(h(4)), tipo: "despesa", desc: "Manutenção - Betoneira 400L", categoria: "equipamento", valor: 260, status: "pago", fornecedor: "Betoneira 400L", docTipo: "FRT", docId: b + "fmv2", docNumero: "" },
{ id: b + "fin8", data: e(h(5)), tipo: "despesa", desc: "Taxas e ART da obra", categoria: "impostos", valor: 890, status: "pago", fornecedor: "CREA-MG" },
{ id: b + "fin15", data: e(f(m, 5)), tipo: "receita", desc: "Aluguel de equipamento ocioso p/ obra vizinha", categoria: "outros", valor: 3200, status: "pendente", fornecedor: "Construtora Vizinhança ME" }
];
R.forEach(function (S) { S.obraId = o; if (S.etapaId == null) S.etapaId = ""; S.obs = ""; i("financeiro", S); });
i("fiscal", { id: b + "nf1", numero: "48213", serie: "1", tipo: "entrada", status: "emitida", naturezaOp: "Venda de mercadoria", parceiro: "Depósito São José", obraId: o, dataEmissao: e(h(1)), valorProdutos: 10827, valorImpostos: 1245, valorTotal: 10827, chaveAcesso: "" });
i("fiscal", { id: b + "nf2", numero: "126", serie: "1", tipo: "saida", status: "emitida", naturezaOp: "Prestação de serviço de construção", parceiro: "Construtora Horizonte Ltda", obraId: o, dataEmissao: e(f(n, 35)), valorProdutos: Math.round(E * 0.95), valorImpostos: Math.round(E * 0.95 * 0.0865), valorTotal: Math.round(E * 0.95), chaveAcesso: "" });
i("centrocusto", { id: b + "cc1", codigo: "CC-OT1", nome: "OBRA TESTE ORÇAPRO", tipo: "direto", obraId: o, valorOrcado: Math.round(Orcamento.totais(s).custoDireto), obs: "Centro de custo da obra de demonstração." });
try { k.marcarOriginais(); } catch (S) {}
return { obraId: o, precoVenda: D };
},
CHAVES: ["clientes", "fornecedores", "colaboradores", "obras", "contratos", "medicoes", "lp_tarefas", "tarefas", "rdo", "requisicoes", "cotacoes", "compras", "estoque", "estoque_mov", "epi", "ponto", "faltas", "folha", "fs_lancamentos", "fs_pagamentos", "frota", "frota_mov", "patrimonio", "financeiro", "fiscal", "centrocusto", "cc_regras", "cc_aprop"],
POR_OBRA: ["centrocusto", "cc_regras", "cc_aprop"],
_digital: function (l) {
return JSON.stringify([l && l.numero, l && l.data, l && l.nome, l && l.descricao,
l && l.atividades, l && l.valor, l && l.obraId]);
},
_chaveDigital: function (l) { return "orcapro:demo:digital:" + l; },
marcarOriginais: function () {
var l = c(), m = {}, n = this;
this.CHAVES.forEach(function (o) {
Store.listar(l, o).forEach(function (p) {
if (p && String(p.id).indexOf(b) === 0) m[o + "|" + p.id] = n._digital(p);
});
});
try { localStorage.setItem(this._chaveDigital(l), JSON.stringify(m)); } catch (o) {}
return m;
},
planoDeRemocao: function () {
var l = c(), m = {}, n = this;
try { m = JSON.parse(localStorage.getItem(this._chaveDigital(l)) || "{}"); } catch (t) {}
var o = Object.keys(m).length > 0;
var p = [], q = [];
this.CHAVES.forEach(function (t) {
Store.listar(l, t).forEach(function (u) {
if (!u || String(u.id).indexOf(b) !== 0) return;
var v = m[t + "|" + u.id];
var w = o ? (v !== undefined && v !== n._digital(u))
: (t === "rdo" || t === "medicoes" || t === "contratos");
(w ? q : p).push({ ch: t, id: u.id, rot: u.numero || u.nome || u.descricao || u.id });
});
});
var r = p.some(function (t) { return t.ch === "obras" && t.id === b + "obra"; });
if (r) {
var s = {};
p.concat(q).forEach(function (t) { s[t.ch + "|" + t.id] = 1; });
this.POR_OBRA.forEach(function (t) {
Store.listar(l, t).forEach(function (u) {
if (!u || String(u.obraId || "") !== b + "obra") return;
if (s[t + "|" + u.id]) return;
p.push({ ch: t, id: u.id, rot: u.nome || u.codigo || u.id, porObra: true });
});
});
}
return { apaga: p, mantem: q, temMapa: o };
},
remover: function (l) {
l = l || {};
var m = c(), n = this.planoDeRemocao(), o = 0;
var p = {};
var q = function (t) { (p[t.ch] = p[t.ch] || []).push(t.id); };
n.apaga.forEach(q);
if (l.apagarMexidos === true) n.mantem.forEach(q);
for (var r in p) {
if (!Object.prototype.hasOwnProperty.call(p, r)) continue;
var s = Store.excluirVarios(m, r, p[r], false);
if (s) Store.lapidarLote(m, r, p[r], "obra-demo");
o += s;
}
try { if (Store.obterOrcamento(m, b + "orc")) { Store.excluirOrcamento(m, b + "orc"); o++; } } catch (t) {}
return { removidos: o, mantidos: (l.apagarMexidos === true ? [] : n.mantem) };
}
};
a.ObraDemo = k;
})(typeof window !== "undefined" ? window : this);
