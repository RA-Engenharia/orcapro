/*RA:83311f7ea88629ad89ba8eeed3f4099e:4268931921a6550671841ae34e863122*/
(function (a) {
"use strict";
function b(n) { return n == null ? "" : String(n); }
function c(n) { return Object.prototype.toString.call(n) === "[object Array]" ? n : []; }
function d(n) { n = Number(n); return isFinite(n) ? n : 0; }
function e(n) { return Math.round(n * 100) / 100; }
function f(n) { n = b(n); try { return n.normalize("NFD").replace(/[̀-ͯ]/g, ""); } catch (o) { return n; } }
function g(n) { return f(n).toLowerCase().replace(/[^a-z0-9]/g, ""); }
function h(n) { return f(b(n)).toLowerCase().replace(/²/g, "2").replace(/³/g, "3").replace(/[^a-z0-9]/g, ""); }
function i(n) { var o = b(n).replace(/^\s+|\s+$/g, "").toLowerCase(); return (o === "—" || o === "-") ? "" : o; }
function j() { return a.Cotacoes || (typeof require === "function" ? require("./cotacoes.js") : null); }
var k = {};
k.ofertas = function (n, o) {
var p = [], q = j();
c(n).forEach(function (r) {
if (!r || !q) return;
c(r.itens).forEach(function (s, t) {
c(r.fornecedores).forEach(function (u, v) {
var w = q.preco(r, t, v);
if (w == null || !(w > 0)) return;
p.push({
origem: "cotacao", cotacaoId: b(r.id), numero: b(r.numero), data: b(r.data).slice(0, 10), status: b(r.status),
fornecedorId: b(u.fornecedorId), fornecedor: b(u.nome) || ("Fornecedor " + (v + 1)),
codigo: b(s.codigo), descricao: b(s.descricao), unidade: b(s.unidade), preco: e(w)
});
});
});
});
c(o).forEach(function (r) {
if (!r || !r.fornecedorRef || r.foraDoCatalogoDesde) return;
if (b(r.tipoItem || "insumo") !== "insumo") return;
var s = d(r.custoUnitario);
if (!(s > 0)) return;
p.push({
origem: "catalogo", cotacaoId: "", numero: "", data: b(r.precoData).slice(0, 10), status: "",
fornecedorId: b(r.fornecedorRef.id), fornecedor: b(r.fornecedorRef.nome),
codigo: b(r.codigo), descricao: b(r.descricao), unidade: b(r.unidade), preco: e(s)
});
});
return p;
};
k.casa = function (n, o) {
var p = "";
if (i(n.codigo) && i(n.codigo) === i(o.codigo)) p = "codigo";
else if (g(n.descricao) && g(n.descricao) === g(o.descricao)) p = "descricao";
return { por: p, mesmaUnidade: h(n.unidade) === h(o.unidade) };
};
k.sugeridas = function (n, o) {
var p = [];
c(o).forEach(function (q) {
var r = k.casa(n, q);
if (r.por && r.mesmaUnidade) p.push(q);
});
p.sort(function (q, r) { return (q.preco - r.preco) || (q.data < r.data ? 1 : q.data > r.data ? -1 : 0); });
return p;
};
k.vigente = function (n) {
return !!(n && n.cotacao && Math.abs(d(n.custoUnitario) - d(n.cotacao.preco)) < 0.005);
};
function l(n, o, p) {
var q = c(n && n.etapas).filter(function (s) { return s.id === o; })[0];
var r = q && c(q.itens).filter(function (s) { return s.id === p; })[0];
return r || null;
}
function m(n) { var o = b(n).slice(0, 10); return /^\d{4}-\d{2}-\d{2}$/.test(o) ? o.slice(8, 10) + "/" + o.slice(5, 7) + "/" + o.slice(0, 4) : o; }
k.rotulo = function (n) {
if (!n) return "";
return (n.fornecedor || "Fornecedor") + (n.origem === "cotacao" ? ", cotação " + (n.numero || "") : ", catálogo") + (n.data ? ", " + m(n.data) : "");
};
k.aplicar = function (n, o, p, q, r) {
r = r || {};
var s = l(n, o, p);
if (!s) return { ok: false, motivo: "Item não encontrado." };
if (a.Orcamento && Orcamento.travadoPorAprovacao && Orcamento.travadoPorAprovacao(n))
return { ok: false, motivo: "Orçamento aprovado não muda o preço. Crie uma revisão." };
var t = e(d(q && q.preco));
if (!(t > 0)) return { ok: false, motivo: "A oferta não tem preço válido." };
if (s.modoCusto === "mo") return { ok: false, motivo: "Este item cobra só mão de obra; preço de fornecedor é de material." };
if (h(s.unidade) !== h(q.unidade))
return { ok: false, motivo: "Unidade diferente (item em " + b(s.unidade) + ", oferta em " + b(q.unidade) + "). O preço não é comparável." };
var u = s.cotacao && s.cotacao.antes != null ? d(s.cotacao.antes) : d(s.custoUnitario);
Orcamento.atualizarItem(n, o, p, { custoUnitario: t });
s.cotacao = {
origem: q.origem === "catalogo" ? "catalogo" : "cotacao",
cotacaoId: b(q.cotacaoId), numero: b(q.numero), data: b(q.data).slice(0, 10),
fornecedorId: b(q.fornecedorId), fornecedor: b(q.fornecedor),
preco: t, antes: u, em: b(r.agoraISO), por: b(r.por)
};
try {
if (s.ajustes && s.ajustes.custoUnitario) s.ajustes.custoUnitario.motivo = "Preço de " + k.rotulo(s.cotacao);
} catch (v) {}
return { ok: true, preco: t, antes: u };
};
k.voltar = function (n, o, p) {
var q = l(n, o, p);
if (!q || !q.cotacao) return { ok: false, motivo: "Este item não tem preço de cotação." };
if (a.Orcamento && Orcamento.travadoPorAprovacao && Orcamento.travadoPorAprovacao(n))
return { ok: false, motivo: "Orçamento aprovado não muda o preço. Crie uma revisão." };
var r = null;
if (a.Ajustes && Ajustes.restaurar && q.ajustes && q.ajustes.custoUnitario) r = Ajustes.restaurar(q, "custoUnitario");
if (r == null) r = d(q.cotacao.antes);
var s = d(q.custoUnitario);
q.custoUnitario = r;
try { Orcamento.repartirParcelas(q, r, Orcamento.garantirConfig(n).arredondamento, s); } catch (t) {}
delete q.cotacao;
return { ok: true, preco: r };
};
k.resumo = function (n) {
var o = [], p = 0;
c(n && n.etapas).forEach(function (q) {
c(q.itens).forEach(function (r) {
if (!k.vigente(r)) return;
var s = r.cotacao, t = d(r.quantidade), u = e((d(s.preco) - d(s.antes)) * t);
p += u;
o.push({
etapaId: q.id, etapa: b(q.nome), itemId: r.id, codigo: b(r.codigo), descricao: b(r.descricao), unidade: b(r.unidade),
quantidade: t, preco: d(s.preco), antes: d(s.antes), impacto: u,
fornecedor: b(s.fornecedor), data: b(s.data), numero: b(s.numero), origem: b(s.origem), rotulo: k.rotulo(s)
});
});
});
return { n: o.length, linhas: o, impacto: e(p) };
};
a.CotPreco = k;
if (typeof module !== "undefined" && module.exports) module.exports = k;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
