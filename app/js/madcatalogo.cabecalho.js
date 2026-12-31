/*RA:28304d6f131bd560d71a521fd66e9d45:c82505158b933fad13ed64d3aac33ec3*/
(function (a) {
"use strict";
var b = null;
var c = { DADOS: b };
var d = {};
b.produtos.forEach(function (f) { d[f.id] = f; });
c.produto = function (f) { return d[f] || null; };
c.porCategoria = function (f) { return b.produtos.filter(function (g) { return g.categoria === f; }); };
c.categorias = function () {
var f = {};
b.produtos.forEach(function (g) { f[g.categoria] = (f[g.categoria] || 0) + 1; });
return f;
};
c.fonte = function (f) { return b.fontes[f.catalogo] || null; };
function e(f) { return String(f == null ? "" : f).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); }
c.buscar = function (f) {
var g = e(f).split(/\s+/).filter(Boolean);
return b.produtos.filter(function (h) {
var i = e([h.id, h.linha, h.nome_pt, h.aplicacao, h.categoria].join(" "));
return g.every(function (j) { return i.indexOf(j) >= 0; });
});
};
c.variante = function (f, g, h) {
var i = (f && f.variantes) || [];
for (var j = 0; j < i.length; j++) if (i[j][g] === h) return i[j];
return null;
};
c.precos = function (f) {
var g = [];
b.orcamentos.forEach(function (h) {
h.itens.forEach(function (i) {
if (i.produtoId === f) g.push({ valorUnit: i.valorUnit, unidade: i.unidade, data: h.data, fornecedor: h.fornecedor,
orcamento: h.numero, variante: i.variante, descricao: i.descricao, codigo: i.codigo, qtd: i.qtd });
});
});
return g.sort(function (h, i) { return String(i.data).localeCompare(String(h.data)); });
};
c.adicionarOrcamento = function (f) {
if (!f || !f.cabecalho || !f.itens) throw new Error("MadCatalogo.adicionarOrcamento: JSON sem cabecalho/itens");
var g = f.cabecalho, h = { arquivo: f.fonte && f.fonte.arquivo, numero: g.numero_curto || g.numero, data: g.data_inclusao,
fornecedor: g.emitente && g.emitente.razao_social, frete: g.frete && g.frete.valor, total: g.totais && g.totais.valor_total, condicoes: g.condicoes_pagamento || [],
itens: f.itens.map(function (i) {
return { codigo: i.codigo_nibra || i.codigo, descricao: i.descricao, unidade: i.unidade, qtd: i.quantidade, valorUnit: i.valor_unitario,
total: i.valor_total, entrega: i.data_entrega, produtoId: i.ligacao_catalogo && i.ligacao_catalogo.produto_id,
variante: i.ligacao_catalogo && i.ligacao_catalogo.variante, obs: i.obs || null };
}) };
b.orcamentos = b.orcamentos.filter(function (i) { return String(i.numero) !== String(h.numero); });
b.orcamentos.push(h);
return h;
};
c.itensSemFicha = function () {
var f = [];
b.orcamentos.forEach(function (g) { g.itens.forEach(function (h) { if (!h.produtoId || !d[h.produtoId]) f.push({ orcamento: g.numero, codigo: h.codigo, descricao: h.descricao }); }); });
return f;
};
c.pset = function (f, g) {
if (!f) return {};
var h = c.fonte(f) || {}, i = {};
function j(m, n) { if (n != null && n !== "") i[m] = n; }
j("RA_Produto_Id", f.id);
j("RA_Produto_Fabricante", h.fabricante);
j("RA_Produto_Linha", f.linha);
j("RA_Produto_Nome", f.nome_pt);
j("RA_Produto_Categoria", f.categoria);
j("RA_Produto_Material", f.material);
j("RA_Produto_Revestimento", f.revestimento);
j("RA_Produto_Aprovacao", f.aprovacao);
j("RA_Produto_Acionamento", (g && g.acionamento) || f.acionamento);
j("RA_Produto_Catalogo", h.arquivo);
j("RA_Produto_Pagina", (g && g.pagina) || f.pagina);
j("RA_Produto_Link", f.link || h.site);
j("RA_Produto_Distribuidor", h.distribuidor_br);
if (g) Object.keys(g).forEach(function (m) {
if (m === "pagina" || m === "acionamento") return;
var n = g[m];
if (n != null && typeof n !== "object") j("RA_Produto_" + m, n);
});
var k = f.dados_tecnicos || {};
var l = g && g.d_mm != null ? String(g.d_mm) : null;
Object.keys(k).forEach(function (m) {
if (m === "pagina" || m === "obs" || k[m] == null) return;
if (typeof k[m] !== "object") j("RA_Produto_" + m, k[m]);
else if (l != null && k[m][l] != null) j("RA_Produto_" + m, k[m][l]);
});
return i;
};
if (typeof module !== "undefined" && module.exports) module.exports = c;
else a.MadCatalogo = c;
})(typeof window !== "undefined" ? window : this);
