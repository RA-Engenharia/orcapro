/*RA:02c495b6bbe4e03c31eb888d4ee04b8d:b3adc9bd26ae3d46fde2ebdba46de0cc*/
(function (a) {
"use strict";
function b() { return a.BimMetalOrcFab; }
function c() { return a.BimMetalUI; }
function d() { return a.BimMetalRelacaoFab; }
function e(r, s) { if (r == null || r === "") return s; var t = Number(String(r).replace(/\./g, function (u, v, w) { return /,/.test(w) ? "" : u; }).replace(",", ".")); return isFinite(t) ? t : s; }
function f(r) { return String(r == null ? "" : r).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function g(r, s, t) { try { if (a.UI) UI.toast(r, s || "ok", t || 7000); } catch (u) {} }
function h(r) { try { if (a.BimShell && BimShell.status) BimShell.status(r); } catch (s) {} }
function i(r) { return document.querySelector(r); }
function j(r) { var s = i('[data-mfo-campo="' + r + '"]'); return s ? s.value : null; }
function k() { try { return a.Auth && Auth.empresaId ? Auth.empresaId() : "default"; } catch (r) { return "default"; } }
var l = "cfg";
var m = "display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:8px 12px;margin:0 0 10px";
function n(r, s, t) {
return '<label style="display:flex;flex-direction:column;font-size:12px;gap:3px"><span>' + f(s) + '</span><input data-mfo-campo="' + r + '" value="' + f(t == null ? "" : t) + '" inputmode="decimal" placeholder="não informado"></label>';
}
function o(r) { return '<h4 style="margin:10px 0 4px;font-size:13px">' + f(r) + "</h4>"; }
function p() { try { var r = c() && c()._G || a.Gestao; return (r && r._bimSel) || ""; } catch (s) { return ""; } }
var q = {
ultimo: null,
doc: function () {
var r = null; try { r = a.Store ? Store.obter(k(), b().ENTIDADE, l) : null; } catch (s) { r = null; }
return r || null;
},
carregar: function () { return b().normalizar(this.doc() || {}); },
area: function () { var r = this.doc(), s = p(); return r && r.areaPorObra && s && r.areaPorObra[s] != null ? r.areaPorObra[s] : ""; },
gravar: function (r, s) {
if (!a.Store) return false;
var t = this.doc() || {}, u = JSON.parse(JSON.stringify(r)), v = p();
u.id = l; u.areaPorObra = t.areaPorObra || {};
if (v) { if (s != null && s !== "") u.areaPorObra[v] = s; else delete u.areaPorObra[v]; }
if (t.criadoEm) u.criadoEm = t.criadoEm;
return !!Store.salvar(k(), b().ENTIDADE, u);
},
estado: function () { return c() ? c().estado() : null; },
numeracao: function () {
var r = this.estado(); if (!r) { g("Abra o modelador primeiro.", "aviso"); return null; }
var s = a.BimMetalFab; if (!s) { g("A fabricação da Metálica não carregou (js/metalfab.js).", "erro", 8000); return null; }
return s.numerar(r);
},
nomeArq: function (r) { return (c() ? c().arqBase() : "obra") + "-" + r; },
abrir: function () {
var r = this;
if (!b()) { g("O orçamento de fábrica não carregou (js/metalorcfab.js).", "erro", 8000); return; }
var s = this.numeracao(); if (!s) return;
if (!s.pecas.length) { g("Não há peça de aço no modelo para orçar.", "aviso"); return; }
var t = this.carregar(), u = b(), v = d() && d().INDICE_ROTULOS ? d().INDICE_ROTULOS : {};
var w = '<p class="muted" style="font-size:12px;margin:0 0 6px">Orçamento da <b>fábrica</b>: aço por kg, mão de obra por hora de cada posto, consumíveis e BDI. A tabela abaixo é da <b>sua empresa</b> (fica salva) e nasce <b>vazia</b>: campo em branco = <b>pendente</b>, o sistema não inventa preço nem produtividade. Modelagem e fabricação — não é cálculo estrutural.</p>';
w += o("Aço — preço por kg, por família (R$/kg)") + '<div style="' + m + '">' + u.FAMILIAS.map(function (x) { return n("aco_" + x[0], x[1], t.aco[x[0]]); }).join("") + "</div>";
w += o("Custo da hora de cada posto (R$/h)") + '<div style="' + m + '">' + u.POSTOS.map(function (x) { return n("hora_" + x.id, x.nome, t.hora[x.id]); }).join("") + "</div>";
w += o("Produtividade por posto (horas por unidade — preencha a base que a fábrica usa)") + '<div style="' + m + '">' +
u.POSTOS.map(function (x) { return x.drivers.map(function (y) { return n("prod_" + x.id + "_" + y[0], x.nome + " — " + y[1], t.prod[x.id][y[0]]); }).join(""); }).join("") + "</div>";
w += o("Consumíveis — preço unitário (a quantidade vem do índice por tonelada da Relação fábrica)") + '<div style="' + m + '">' + Object.keys(v).map(function (x) { return n("cons_" + x, v[x][0] + " — preço unitário (R$)", t.consum[x]); }).join("") + "</div>";
w += o("Perda, BDI e área") + '<div style="' + m + '">' + n("perda", "Perda de material (%)", t.perdaPct) + n("bdi", "BDI / margem sobre o custo (%)", t.bdiPct) + n("area", "Área construída desta obra (m²) — para o R$/m²", this.area()) + "</div>";
w += '<div data-mfo="res-orcfab"></div>';
UI.modal("Orçamento de fábrica — por kg e hora", w, [
{ texto: "Calcular e salvar a tabela", classe: "primary", onClick: function () { r._calc(true); } },
{ texto: "Baixar .xlsx", onClick: function () { r._calc(true); r.xlsx(); } },
{ texto: "Baixar HTML", onClick: function () { r._calc(true); r.htmlDoc(); } },
{ texto: "Fechar", onClick: function () { UI.fecharModal(); } }]);
this._calc(false);
},
_calc: function (r) {
var s = b(), t = this.carregar(), u = this.area();
if (r) {
var v = d() && d().INDICE_ROTULOS ? Object.keys(d().INDICE_ROTULOS) : [];
t = s.vazio();
s.FAMILIAS.forEach(function (B) { t.aco[B[0]] = e(j("aco_" + B[0]), null); });
s.POSTOS.forEach(function (B) { t.hora[B.id] = e(j("hora_" + B.id), null); B.drivers.forEach(function (C) { t.prod[B.id][C[0]] = e(j("prod_" + B.id + "_" + C[0]), null); }); });
v.forEach(function (B) { t.consum[B] = e(j("cons_" + B), null); });
t.perdaPct = e(j("perda"), null); t.bdiPct = e(j("bdi"), null);
t = s.normalizar(t); u = j("area");
if (!this.gravar(t, u)) g("Não consegui salvar a tabela de parâmetros (armazenamento cheio?).", "erro");
}
var w = this.numeracao(); if (!w) return null;
var x = a.BimMetalFab.listas(this.estado(), w);
var y = null; try { y = a.MetalFabUI && MetalFabUI.cfg ? MetalFabUI.cfg().relacao : null; } catch (B) { y = null; }
var z = s.calcular(x, w, t, { areaM2: e(u, 0), relacao: y || {} });
this.ultimo = { tipo: "orcfab", orcamento: z, resumo: z.resumo };
var A = i('[data-mfo="res-orcfab"]'); if (A) A.innerHTML = s.html(z, { obra: c() ? c().nomeObra() : "" });
h("Orçamento de fábrica: " + s.br(z.resumo.kg, 0) + " kg, custo R$ " + s.br(z.resumo.custo, 2) + (z.resumo.parcial ? " (parcial — " + z.pendencias.length + " pendência(s))" : "") + ".");
return z;
},
_atual: function () { return this.ultimo && this.ultimo.tipo === "orcfab" ? this.ultimo.orcamento : this._calc(false); },
excel: function (r, s, t) {
var u = this;
var v = function () {
r(a.ExcelJS).xlsx.writeBuffer().then(function (w) { if (c()) c().baixar(s, w, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"); if (t) t(w); },
function (w) { g("Não gerei a planilha: " + (w && w.message ? w.message : w), "erro"); });
};
if (a.ExcelJS) v(); else if (a.ExcelOrc && ExcelOrc.ensureExcelJS) ExcelOrc.ensureExcelJS(v); else g("O gerador de Excel não carregou.", "erro");
},
xlsx: function () {
var r = this._atual(), s = this, t = this.nomeArq("orcamento-de-fabrica.xlsx"); if (!r) return;
this.excel(function (u) { return b().xlsx(r, u, { obra: c() ? c().nomeObra() : "" }); }, t, function () {
s.ultimo = { tipo: "orcfab", orcamento: r, resumo: r.resumo, xlsx: t };
g("Orçamento de fábrica" + (r.resumo.parcial ? " (parcial — " + r.pendencias.length + " pendência(s))" : "") + " — " + t + ".", "ok", 9000);
});
},
htmlDoc: function () {
var r = this._atual(); if (!r) return;
var s = this.nomeArq("orcamento-de-fabrica.html"); if (c()) c().baixar(s, b().htmlDocumento(r, { obra: c().nomeObra() }), "text/html;charset=utf-8");
this.ultimo = { tipo: "orcfab", orcamento: r, resumo: r.resumo, html: s };
g("Orçamento de fábrica em HTML — " + s + ".", "ok", 7000);
}
};
a.MetalOrcFabUI = q;
if (typeof module !== "undefined" && module.exports) module.exports = q;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
