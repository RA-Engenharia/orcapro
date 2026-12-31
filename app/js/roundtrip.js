/*RA:0c967805c9b03578b0aceec3897846ec:813f0823f9229c0191c601d0bf4e1c75*/
(function (a) {
"use strict";
var b = {
lerMeta: function (c) {
try {
var d = c.getWorksheet("_meta");
if (!d) return { erro: "sem-meta" };
var e = JSON.parse(String(d.getCell("A1").value || ""));
if (!e || e.tipo !== "orcapro-meta") return { erro: "sem-meta" };
var f = "";
for (var g = 0; g < (e.partes || 1); g++) f += String(d.getCell("A" + (g + 2)).value || "");
var h = { cab: e, orc: JSON.parse(f) };
try {
if (e.propriasPartes > 0) {
var i = "";
for (var j = 0; j < e.propriasPartes; j++) i += String(d.getCell("B" + (j + 2)).value || "");
var k = JSON.parse(i);
if (k && Array.isArray(k.itens) && k.itens.length) h.proprias = k.itens;
}
} catch (l) { h.propriasErro = String((l && l.message) || l); }
return h;
} catch (l) { return { erro: "meta-corrompida", detalhe: l.message }; }
},
propriasFaltando: function (c, d) {
var e = [];
(Array.isArray(c) ? c : []).forEach(function (f) {
if (!f || !f.codigo) return;
var g = null;
try { g = d(f.codigo); } catch (i) {}
if (!g) { e.push({ item: f, motivo: "ausente" }); return; }
var h = Number(g.custoUnitario) !== Number(f.custoUnitario) ||
(Util.arr(g.insumos).length !== Util.arr(f.insumos).length);
if (h) e.push({ item: f, motivo: "diferente", atual: g });
});
return e;
},
_flatten: function (c) {
var d = [];
Util.arr(c && c.etapas).forEach(function (e) {
Util.arr(e.itens).forEach(function (f) { d.push({ etapa: e.nome || e.codigo || "", it: f }); });
});
return d;
},
extrairEdicoes: function (c, d) {
var e = c.getWorksheet("Analítica");
if (!e) return { erro: "sem-analitica" };
var f = this._flatten(d);
var g = [];
e.eachRow(function (h, i) {
if (i <= 6) return;
var j = h.getCell(11).value;
if (j == null || String(j).trim() === "" || String(j) === "Etapa") return;
var k = h.getCell(6).value, l = h.getCell(7).value;
g.push({ qtd: Util.num(k && k.result != null ? k.result : k), custoUnit: Util.num(l && l.result != null ? l.result : l) });
});
if (g.length !== f.length) return { erro: "estrutura-alterada", detalhe: g.length + " linhas de item no Excel vs " + f.length + " no snapshot (linhas inseridas/removidas não são suportadas — edite quantidades e custos)" };
return g.map(function (h, i) {
return { itemId: f[i].it.id, codigo: f[i].it.codigo || "", descricao: f[i].it.descricao || "", etapa: f[i].etapa, qtd: h.qtd, custoUnit: h.custoUnit };
});
},
diff: function (c, d) {
var e = {};
Util.arr(c && c.etapas).forEach(function (h) {
Util.arr(h.itens).forEach(function (i) { e[i.id] = i; });
});
var f = [];
f.recusadas = [];
var g = function (h) { return Math.round((Util.num(h) + Number.EPSILON) * 10000) / 10000; };
(Array.isArray(d) ? d : []).forEach(function (h) {
var i = e[h.itemId];
if (!i) return;
if (g(i.quantidade) !== g(h.qtd)) {
if (b._travado(c, i)) f.recusadas.push({ codigo: h.codigo, campo: "quantidade", travado: true, motivo: "item da planilha do órgão — quantidade travada no modo licitação (se o edital permitir alterar, use 'Liberar edição' no painel Licitação)" });
else if (h.qtd > 0) f.push({ itemId: h.itemId, codigo: h.codigo, descricao: h.descricao, etapa: h.etapa, campo: "quantidade", de: Util.num(i.quantidade), para: g(h.qtd) });
else f.recusadas.push({ codigo: h.codigo, campo: "quantidade", motivo: "zerada no Excel — zero não é quantidade; para remover o item, remova no app" });
}
if (g(i.custoUnitario) !== g(h.custoUnit)) {
if (h.custoUnit > 0) f.push({ itemId: h.itemId, codigo: h.codigo, descricao: h.descricao, etapa: h.etapa, campo: "custoUnitario", de: Util.num(i.custoUnitario), para: g(h.custoUnit) });
else f.recusadas.push({ codigo: h.codigo, campo: "custo unitário", motivo: "zerado no Excel — zero não é preço; cote e preencha no app" });
}
});
return f;
},
validar: function (c, d) {
var e = (typeof CONFIG !== "undefined" && CONFIG.schemaVersao) || 3;
if (c.schemaVersao && c.schemaVersao > e) return { erro: "schema-novo" };
if (d && c.id && d.id !== c.id) return { erro: "outro-orcamento", numero: c.numero || "" };
return { ok: true };
},
_travado: function (c, d) {
return !!(typeof Orcamento !== "undefined" && Orcamento._travadoOrgao && Orcamento._travadoOrgao(c, d));
},
aplicar: function (c, d) {
var e = 0, f = this;
var g = (typeof Licitacao !== "undefined" && Licitacao.CAMPOS_TRAVADOS) || ["quantidade", "descricao", "unidade"];
Util.arr(c && c.etapas).forEach(function (h) {
Util.arr(h.itens).forEach(function (i) {
(d || []).forEach(function (j) {
if (j.itemId !== i.id) return;
if (g.indexOf(j.campo) >= 0 && f._travado(c, i)) return;
var k = {};
k[j.campo] = j.para;
Orcamento.atualizarItem(c, h.id, i.id, k);
e++;
});
});
});
return e;
},
textoRecusadas: function (c) {
c = Util.arr(c);
if (!c.length) return "";
var d = c.filter(function (h) { return h.travado; }), e = c.filter(function (h) { return !h.travado; });
var f = function (h) {
return h.slice(0, 3).map(function (i) { return (i.codigo || "item") + " (" + i.campo + ")"; }).join("; ") + (h.length > 3 ? "…" : "");
};
var g = [];
if (d.length) g.push(d.length + " de item da planilha do órgão, travado no modo licitação: " + f(d) + ". Para alterar, use 'Liberar edição' no painel Licitação (se o edital permitir)");
if (e.length) g.push(e.length + " zerada(s) no Excel: " + f(e) + ". Zero não entra — ajuste no app");
return c.length + " edição(ões) do Excel NÃO aplicada(s) — " + g.join(" · ") + ".";
}
};
a.Roundtrip = b;
if (typeof module !== "undefined" && module.exports) module.exports = b;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
