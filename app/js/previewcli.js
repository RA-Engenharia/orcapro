/*RA:caf03c4d7ef0ef813f14c6c72d038556:299bf9017f17eedc3d1bae1669fa5569*/
(function (a) {
"use strict";
var b = "prev:";
function c() {
if (a.Perfis) return a.Perfis;
if (typeof require === "function") { try { return require("./perfis.js"); } catch (f) {} }
return null;
}
function d() { return a.Store; }
var e = {
PREFIXO: b,
ehPrevia: function (f) {
return typeof f === "string" && f.indexOf(b) === 0;
},
ativo: function () {
try { return this.ehPrevia(a.Auth && a.Auth.empresaId()); }
catch (f) { return false; }
},
perfilAtivo: function () {
try {
var f = a.Auth.empresaId();
return this.ehPrevia(f) ? f.slice(b.length) : "";
} catch (g) { return ""; }
},
disponiveis: function () {
var f = c();
if (!f || !f.listarPrivados) return [];
try { return f.listarPrivados(); } catch (g) { return []; }
},
entrar: function (f) {
var g = c(), h = d();
if (!g || !h || !a.Auth) return { ok: false, erro: "sistema não carregado" };
var i = this.disponiveis();
var j = null;
for (var k = 0; k < i.length; k++) if (i[k].id === f) j = i[k];
if (!j) return { ok: false, erro: "Perfil não disponível nesta máquina." };
var l = b + f;
a.Auth._usuario = {
empresaId: l,
empresa: j.nome || "Prévia",
email: "previa@orcapro.local",
plano: "PRO",
papel: "admin",
modulos: null,
obras: null,
aprovador: true
};
try {
g.aplicar(f);
g.semear(f);
this._semearExemplo(l, f);
} catch (m) {
return { ok: false, erro: m.message || String(m) };
}
return { ok: true, perfil: j };
},
sair: function () {
try { a.location.href = a.location.pathname; }
catch (f) { try { a.location.reload(); } catch (g) {} }
},
faixaHtml: function () {
if (!this.ativo()) return "";
var f = (a.Util && a.Util.esc) ? a.Util.esc : function (h) { return String(h == null ? "" : h); };
var g = "";
try { g = c().atual().nome || ""; } catch (h) {}
return '<div class="previa-faixa" style="position:fixed;left:0;right:0;bottom:0;z-index:9000;'
+ 'background:#7c2d12;color:#fff;padding:8px 16px;box-shadow:0 -6px 18px rgba(0,0,0,.25);'
+ 'display:flex;gap:14px;align-items:center;flex-wrap:wrap;font-size:13.5px">'
+ "<b>Você está vendo a versão de " + f(g) + "</b>"
+ '<span style="opacity:.85">Dados de exemplo. Nada aqui é do cliente, e nada toca a sua conta.</span>'
+ '<button class="btn sm" data-acao="previa-sair" style="margin-left:auto">Sair da prévia</button>'
+ "</div>";
},
_semearExemplo: function (f, g) {
var h = d(), i = c();
function j(o, p) { try { h.salvar(f, o, p); } catch (q) {} }
function k(o) { try { return i.permite(o); } catch (p) { return false; } }
var l = this._diasAtras;
j("clientes", { id: "px-cli", nome: "Cliente Exemplo Ltda", cpfCnpj: "00.000.000/0001-00", email: "contato@exemplo.com", telefone: "(00) 0000-0000" });
j("clientes", { id: "px-cli2", nome: "Segundo Cliente Exemplo", cpfCnpj: "00.000.000/0002-00" });
j("obras", { id: "px-obra", nome: "Obra Exemplo — Residência", clienteId: "px-cli", status: "andamento", endereco: "Rua Exemplo, 100", dataInicio: l(45) });
j("obras", { id: "px-obra2", nome: "Obra Exemplo — Área de lazer", clienteId: "px-cli2", status: "andamento", endereco: "Av. Exemplo, 200", dataInicio: l(20) });
if (k("colaboradores")) {
[
["px-c1", "Colaborador Exemplo 1", "Encarregado", "px-obra"],
["px-c2", "Colaborador Exemplo 2", "Montador", "px-obra"],
["px-c3", "Colaborador Exemplo 3", "Montador", "px-obra"],
["px-c4", "Colaborador Exemplo 4", "Ajudante", "px-obra"],
["px-c5", "Colaborador Exemplo 5", "Montador", "px-obra2"],
["px-c6", "Colaborador Exemplo 6", "Ajudante", "px-obra2"]
].forEach(function (o) {
j("colaboradores", {
id: o[0], nome: o[1], funcao: o[2], obraId: o[3],
status: "ativo", pagaProducao: true, regime: "clt",
admissao: l(200), salario: 0, chavePix: ""
});
});
}
if (k("fornecedores")) {
j("fornecedores", { id: "px-forn", nome: "Madeireira Exemplo", telefone: "(00) 0000-0000" });
j("fornecedores", { id: "px-forn2", nome: "Depósito Exemplo", telefone: "(00) 0000-0001" });
}
if (k("carpintaria")) {
[
["px-mad1", "Espécie A", "Deck", "2x10", 240, 232, 12],
["px-mad2", "Espécie B", "Forro", "1x10", 180, 174, 20],
["px-mad3", "Espécie C", "Ripado", "1x5", 96, 92, 8],
["px-mad4", "Espécie D", "Caibro", "5x6", 148, 155, 30]
].forEach(function (o) {
j("carp_madeiras", {
id: o[0], especie: o[1], aplicacao: o[2], dimensao: o[3], unidade: "m²",
precos: [
{ fornecedorId: "px-forn", valor: o[4], data: l(o[6]) },
{ fornecedorId: "px-forn2", valor: o[5], data: l(o[6] + 15) }
]
});
});
j("carp_mo", { id: "px-s1", servico: "Deck", unidade: "m²", valor: 120 });
j("carp_mo", { id: "px-s2", servico: "Forro", unidade: "m²", valor: 90 });
j("carp_mo", { id: "px-s3", servico: "Ripado", unidade: "m²", valor: 75 });
j("carp_mo", { id: "px-s4", servico: "Caibro", unidade: "m", valor: 38 });
j("carp_propostas", {
id: "px-prop", numero: "EXEMPLO-001", titulo: "Deck da área externa",
clienteId: "px-cli", obraId: "px-obra", data: l(3), margemPct: 40,
itensMadeira: [
{ madeiraId: "px-mad1", qtd: 40, fornecedorId: "px-forn" },
{ madeiraId: "px-mad3", qtd: 18, fornecedorId: "px-forn2" }
],
itensMO: [{ servicoId: "px-s1", qtd: 40 }, { servicoId: "px-s3", qtd: 18 }],
detalhes: ["degrau"]
});
j("carp_propostas", {
id: "px-prop2", numero: "EXEMPLO-002", titulo: "Forro e ripado — sala",
clienteId: "px-cli2", obraId: "px-obra2", data: l(26), margemPct: 38,
itensMadeira: [{ madeiraId: "px-mad2", qtd: 82, fornecedorId: "px-forn" }],
itensMO: [{ servicoId: "px-s2", qtd: 82 }],
fechadaEm: l(26)
});
j("carp_parceiros", {
id: "px-parc", nome: "Parceiro Exemplo", login: "parceiro.exemplo",
margemMadeiraPct: 35, ajusteMOPct: -10, fornecedorId: "px-forn", ativo: true
});
}
if (k("rdo")) {
var m = [
{ id: "px-rdo1", n: "001", obra: "px-obra", d: 12, est: "publicado", serv: "Deck", prev: 60, exec: 22, prod: [["px-c1", 12], ["px-c2", 10]], fotos: ["Início do assoalho", "Estrutura nivelada"] },
{ id: "px-rdo2", n: "002", obra: "px-obra", d: 9, est: "aprovado", serv: "Deck", prev: 60, exec: 18, prod: [["px-c2", 10], ["px-c3", 8]] },
{ id: "px-rdo3", n: "003", obra: "px-obra", d: 5, est: "aprovado", serv: "Ripado", prev: 18, exec: 18, prod: [["px-c3", 11], ["px-c4", 7]], fotos: ["Ripado da lateral"] },
{ id: "px-rdo4", n: "004", obra: "px-obra", d: 2, est: "em_aprovacao", serv: "Deck", prev: 60, exec: 9, prod: [] },
{ id: "px-rdo5", n: "005", obra: "px-obra2", d: 4, est: "aprovado", serv: "Forro", prev: 82, exec: 26, prod: [["px-c5", 16], ["px-c6", 10]] }
];
var n = this;
m.forEach(function (o) {
j("rdo", {
id: o.id, numero: o.n, obraId: o.obra, data: l(o.d),
estado: o.est, clima: "bom",
observacoes: o.est === "em_aprovacao" ? "Diário do dia aguardando o encarregado." : "",
fotos: o.fotos ? o.fotos.map(function (p, q) { return { d: n._fotoExemplo(q), leg: p }; }) : [],
atividadesItens: [{
descricao: o.serv, unidade: "m²", qtdPrevista: o.prev, qtdExecutada: o.exec,
producao: k("producao") ? o.prod.map(function (p) { return { colaboradorId: p[0], qtd: p[1] }; }) : []
}]
});
});
}
if (k("usuarios")) {
j("equipe", {
id: "px-u1", nome: "Encarregado Exemplo", login: "encarregado",
departamento: "engenharia", ativo: true,
modulos: ["dashboard", "rdo", "producao", "obras", "galeria"]
});
j("equipe", {
id: "px-u2", nome: "Escritório Exemplo", login: "escritorio",
departamento: "administrativo", ativo: true,
modulos: ["dashboard", "carpintaria", "clientes", "obras", "financeiro", "folha", "folhasemanal", "remunvar"]
});
}
if (k("estoque")) {
j("estoque", {
id: "px-est1", nome: "Parafuso inox 4,5x60", categoria: "outros", unidade: "cx",
saldo: 7, estoqueMin: 4, custoUnit: 89.9, obraId: "", localizacao: "Prateleira A"
});
j("estoque", {
id: "px-est2", nome: "Óleo protetor para deck", categoria: "outros", unidade: "gl",
saldo: 2, estoqueMin: 3, custoUnit: 210, obraId: "", localizacao: "Prateleira B"
});
j("estoque_mov", {
id: "px-mov1", itemId: "px-est1", itemNome: "Parafuso inox 4,5x60",
tipo: "entrada", qtd: 10, custoUnit: 89.9, data: l(18), obraId: "",
docTipo: "NF", docNumero: "000.111", obs: "Compra de reposição"
});
j("estoque_mov", {
id: "px-mov2", itemId: "px-est1", itemNome: "Parafuso inox 4,5x60",
tipo: "saida", qtd: 3, custoUnit: 89.9, data: l(6), obraId: "px-obra",
retiradoPorId: "px-c2", retiradoPorNome: "Colaborador Exemplo 2",
obs: "Montagem do deck"
});
}
if (k("patrimonio")) {
j("patrimonio", {
id: "px-pat1", descricao: "Serra circular Exemplo", categoria: "equipamento",
numeroPatrimonio: "FER-001", valorAquisicao: 1290, dataAquisicao: l(160),
depreciacaoAnual: 10, estado: "usado", obraId: "px-obra",
localizacao: "Com a equipe", responsavelId: "px-c1", responsavelNome: "Colaborador Exemplo 1"
});
j("patrimonio", {
id: "px-pat2", descricao: "Parafusadeira Exemplo", categoria: "equipamento",
numeroPatrimonio: "FER-002", valorAquisicao: 640, dataAquisicao: l(90),
depreciacaoAnual: 10, estado: "novo", obraId: "", localizacao: "Almoxarifado"
});
}
if (k("financeiro")) {
j("financeiro", {
id: "px-fin1", data: l(20), desc: "Entrada da proposta EXEMPLO-002",
tipo: "receita", categoria: "obra", valor: 9800, status: "recebido", obraId: "px-obra2"
});
j("financeiro", {
id: "px-fin2", data: l(18), desc: "Madeira — pedido da semana",
tipo: "despesa", categoria: "material", valor: 6420, status: "pago", obraId: "px-obra"
});
j("financeiro", {
id: "px-fin3", data: l(6), desc: "Combustível", tipo: "despesa",
categoria: "outros", valor: 180, status: "pago", obraId: "px-obra"
});
}
if (k("folha")) {
j("folha", {
id: "px-folha1", colaboradorId: "px-c1", competencia: this._competencia(1),
salarioBase: 2400, encargosPct: 36, horasExtras: 0, descontos: 0,
obraId: "px-obra", status: "aberta"
});
j("folha", {
id: "px-folha2", colaboradorId: "px-c2", competencia: this._competencia(1),
salarioBase: 2100, encargosPct: 36, horasExtras: 120, descontos: 0,
obraId: "px-obra", status: "aberta"
});
}
if (k("folhasemanal")) {
j("fs_lancamentos", {
id: "px-fs1", semana: l(7), obraId: "px-obra", colaboradorId: "px-c2",
nome: "Colaborador Exemplo 2", funcao: "Montador", favorecido: "", chavePix: "",
tipo: "producao", dias: {}, faltas: [], he: 0,
obs: "Remuneração variável — apuração de exemplo"
});
}
},
_fotoExemplo: function (f) {
var g = [["#b7793f", "#8c5a2b"], ["#7d9a6d", "#5d7a50"], ["#7c8ca0", "#5c6b7d"]];
var h = g[(f || 0) % g.length];
var i = '<svg xmlns="http://www.w3.org/2000/svg" width="320" height="240">'
+ '<rect width="320" height="240" fill="' + h[0] + '"/>'
+ '<g fill="' + h[1] + '">'
+ '<rect y="40" width="320" height="26"/><rect y="92" width="320" height="26"/>'
+ '<rect y="144" width="320" height="26"/><rect y="196" width="320" height="26"/></g>'
+ '<text x="160" y="26" font-family="Arial" font-size="15" fill="#fff" text-anchor="middle" opacity=".9">foto de exemplo</text>'
+ "</svg>";
return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(i);
},
_diasAtras: function (f) {
var g = new Date();
g.setDate(g.getDate() - (f || 0));
return g.getFullYear() + "-" + ("0" + (g.getMonth() + 1)).slice(-2) + "-" + ("0" + g.getDate()).slice(-2);
},
_competencia: function (f) {
var g = new Date();
g.setDate(1);
g.setMonth(g.getMonth() - (f || 0));
return g.getFullYear() + "-" + ("0" + (g.getMonth() + 1)).slice(-2);
},
_hoje: function () {
var f = new Date();
return f.getFullYear() + "-" + ("0" + (f.getMonth() + 1)).slice(-2) + "-" + ("0" + f.getDate()).slice(-2);
},
limpar: function (f) {
var g = b + f;
var h = [];
try {
for (var i = 0; i < a.localStorage.length; i++) {
var j = a.localStorage.key(i);
if (j && j.indexOf("orcapro:" + g + ":") === 0) h.push(j);
}
h.forEach(function (k) { a.localStorage.removeItem(k); });
} catch (k) {}
return h.length;
}
};
a.PreviewCli = e;
if (typeof module !== "undefined" && module.exports) module.exports = e;
})(typeof window !== "undefined" ? window : this);
