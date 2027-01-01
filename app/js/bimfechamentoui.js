/*RA:c675acccd0d2cb6abbefcddc6d85cd1d:a3849226d94b8aabb80e36c4dcb10e63*/
(function (a) {
"use strict";
function b() { return a.BimFechamento || null; }
function c() { return a.BIM || null; }
function d(k) { return Array.isArray(k) ? k : []; }
function e(k, l) { var m = Math.pow(10, l == null ? 2 : l); return String(Math.round(Number(k || 0) * m) / m).replace(".", ","); }
function f(k, l, m) { return { id: k, rotulo: l, tipo: "texto", somenteLeitura: true, valor: m }; }
function g(k) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(k); } catch (l) {} }
function h(k, l) { return c() && c().b2Op ? c().b2Op({ op: "ajustar", id: k, campos: l }) : false; }
var i = "Composição do tipo";
var j = {
secoes: function (k, l) {
var m = b(); if (!m || !k || k.tipo !== "parede") return [];
if (!m.eh(k)) {
var n = [{ id: "b2:fe:virar", rotulo: "Transformar em", tipo: "lista", valor: "", opcoes: [{ id: "", rotulo: "Escolha o ripado, brise ou cobogó" }].concat(Object.keys(m.TIPOS).map(function (v) { return { id: v, rotulo: m.TIPOS[v].rotulo }; })) }];
if (k.fechAntes && k.fechAntes.fech) n.push({ id: "b2:fe:refazer", rotulo: "Esta parede já foi fechamento", tipo: "botao", rotuloBotao: "Refazer: " + k.fechAntes.rotulo, fn: function () { h(k.id, { tipoParede: k.fechAntes }); } });
return [{ nome: "Fechamento de fachada", params: n }];
}
var o = m.fechDe(k), p = null;
try { p = a.BimEdit.vaosDasParedes(l.estado, c().familiaAvaliar)[k.id]; } catch (v) { p = null; }
var q = m.campos(o).map(function (v) {
var w = m.ler(o, v.k), x = "b2:fe:" + v.k;
if (v.op) return { id: x, rotulo: v.r, tipo: "lista", valor: w, opcoes: v.op.map(function (y) { return { id: y[0], rotulo: y[1] }; }) };
return { id: x, rotulo: v.r, tipo: "numero", passo: "1", valor: w };
});
q.push({ id: "b2:fe:todas", rotulo: "Fechamentos iguais", tipo: "botao", rotuloBotao: "Aplicar estes parâmetros a todos do mesmo tipo", fn: function () { j.aplicarATodas(k, l); } });
q.push({ id: "b2:fe:voltar", rotulo: "Parede", tipo: "botao", rotuloBotao: "Voltar à parede de antes", fn: function () { h(k.id, { fechamento: { voltar: true } }); } });
var r = m.resumo(k, p ? p.aceitos : []), s = [f("b2:fe:q:area", "Área de vista (sem vãos)", e(r.area) + " m²")];
if (o.el === "cobogo") s.push(f("b2:fe:q:bl", "Blocos", r.blocos + " inteiros" + (r.blocosCortados ? " + " + r.blocosCortados + " cortados" : "") + " (sem perda)"));
else {
s.push(f("b2:fe:q:pc", "Peças", r.pecas + " un · " + e(r.metros, 1) + " m (sem perda)"));
s.push(f("b2:fe:q:ps", "Eixo a eixo real", e(r.passoReal * 1000, 1) + " mm, ajustado para fechar certo nas pontas"));
if (r.travessas) s.push(f("b2:fe:q:tr", "Travessas", r.travessas + " un · " + e(r.metrosTravessa, 1) + " m"));
}
if (r.metrosMoldura) s.push(f("b2:fe:q:mo", "Moldura", e(r.metrosMoldura, 1) + " m"));
if (r.volume > 0) s.push(f("b2:fe:q:vo", "Volume de material", e(r.volume, 3) + " m³"));
if (r.massa) s.push(f("b2:fe:q:ma", "Peso das peças (catálogo)", e(r.massa, 1) + " kg"));
if (r.areaPintura) s.push(f("b2:fe:q:pi", "Área para verniz ou stain", e(r.areaPintura, 1) + " m² (as quatro faces)"));
var t = [];
if (r.comp) {
var u = d(k.servicos).some(function (v) { return String(v.codigo) === r.comp.cod; });
t.push(f("b2:fe:o:c", "Composição SINAPI", r.comp.cod + " · por m²" + (u ? " · já está no orçamento desta parede" : "")));
if (!u) t.push({ id: "b2:fe:o:usar", rotulo: "Orçamento do modelo", tipo: "botao", rotuloBotao: "Usar a composição nesta parede", fn: function () { j.usarComposicao(k, r.comp.cod); } });
} else t.push(f("b2:fe:o:c", "Composição SINAPI", "não há composição SINAPI igual a este fechamento: escolha a sua no orçamento da peça"));
if (r.insumo) t.push(f("b2:fe:o:i", "Insumo SINAPI da peça", r.insumo.cod + " · " + e(r.metros, 1) + " m"));
if (o.fonte) t.push(f("b2:fe:o:f", "Fonte das medidas", o.fonte));
m.pendencias(o).forEach(function (v, w) { t.push(f("b2:fe:p" + w, "Pendente", v)); });
r.avisos.forEach(function (v, w) { t.push(f("b2:fe:a" + w, "Atenção", v)); });
return [{ nome: "Fechamento de fachada", params: q, topo: true }, { nome: "Fechamento: quantitativo", params: s }, { nome: "Fechamento: orçamento e fontes", params: t }];
},
campos: function (k, l, m) {
var n = b(); if (!n || !k) return null;
if (l === "virar") { var o = n.fotoDe(m); return o ? { tipoParede: o } : null; }
var p = n.fechDe(k); if (!p) return null;
var q = n.trocar(p, l, m);
if (!q.ok) { g(q.motivo); return null; }
if (JSON.stringify(q.fech) === JSON.stringify(p)) return null;
return { tipoParede: n.foto(q.fech) };
},
usarComposicao: function (k, l) {
var m = c(); if (!m || !m.elementoOrcar) return false;
var n = JSON.parse(JSON.stringify(d(k.servicos))).filter(function (p) { return p.rotulo !== i; });
n.unshift({ codigo: l, medida: "area", fator: 1, rotulo: i });
var o = m.elementoOrcar(k.id, n); if (o) g("Composição " + l + " no orçamento desta parede, por m²."); return o;
},
aplicarATodas: function (k, l) {
var m = b(), n = m.fechDe(k), o = [], p = c(); if (!p || !p.editarLote) return false;
d(l && l.estado && l.estado.caixas).forEach(function (r) { var s = m.fechDe(r); if (s && r.id !== k.id && s.base === n.base && JSON.stringify(s) !== JSON.stringify(n)) o.push({ op: "ajustar", id: r.id, campos: { tipoParede: m.foto(n) } }); });
if (!o.length) { g("Nenhum outro fechamento deste tipo está diferente."); return false; }
var q = p.editarLote({ op: "lote", id: "fe" + Date.now().toString(36), origem: "fechamento", pedido: "Parâmetros do fechamento em todos do mesmo tipo", ops: o });
if (q) g(o.length + (o.length === 1 ? " fechamento atualizado." : " fechamentos atualizados.")); return q;
}
};
a.BimFechamentoUI = j;
if (typeof module !== "undefined" && module.exports) module.exports = j;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
