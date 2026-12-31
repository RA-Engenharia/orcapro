/*RA:b3f03e0612d4dcb63cd28d90cc57fb20:6488683e8036361986f7139d73dbc0f2*/
(function (a) {
"use strict";
function b() { return a.BimMetalProducao; }
function c() { return a.BimMetalUI; }
function d(o, p) { if (o == null || o === "") return p; var q = Number(String(o).replace(",", ".")); return isFinite(q) ? q : p; }
function e(o) { return String(o == null ? "" : o).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function f(o) { return Array.isArray(o) ? o : []; }
function g(o, p, q) { try { if (a.UI) UI.toast(o, p || "ok", q || 6000); } catch (r) {} }
function h(o) { try { if (a.BimShell && BimShell.status) BimShell.status(o); } catch (p) {} }
function i(o) { return document.querySelector(o); }
function j() { try { return a.Auth && Auth.empresaId ? Auth.empresaId() : "default"; } catch (o) { return "default"; } }
function k() {
try { var o = (a.Auth && Auth.usuario && Auth.usuario()) || {}; return (a.Auth && Auth.nome && Auth.nome()) || o.email || o.usuarioId || o.nome || ""; } catch (p) { return ""; }
}
function l(o) { if (!o) return ""; var p = new Date(o); if (isNaN(p.getTime())) return String(o); function q(r) { return (r < 10 ? "0" : "") + r; } return q(p.getDate()) + "/" + q(p.getMonth() + 1) + "/" + p.getFullYear() + " " + q(p.getHours()) + ":" + q(p.getMinutes()); }
var m = "width:100%;font-size:12px";
var n = {
ultimo: null, _obra: null, _filtro: { texto: "", kind: "", etapa: "", estado: "" },
base: function () {
var o = ""; try { o = (a.App && App.URL_PWA) || ""; } catch (p) { o = ""; }
if (!o) { try { o = String(a.location.href || "").replace(/#.*$/, "").replace(/\?.*$/, ""); } catch (p) { o = ""; } }
return /^https?:/i.test(o) ? o : "";
},
obraAtual: function () {
var o = (c() && c()._G) || a.Gestao, p = o && o._bimSel, q = null;
try { q = p && a.Store ? Store.obter(j(), "obras", p) : null; } catch (r) { q = null; }
return p ? { id: p, nome: (q && q.nome) || (c() && c().nomeObra ? c().nomeObra() : "obra") } : null;
},
todos: function () { try { return a.Store ? Store.listar(j(), b().ENTIDADE) : []; } catch (o) { return []; } },
nomeDaObra: function (o) { try { var p = a.Store ? Store.obter(j(), "obras", o) : null; return (p && p.nome) || ""; } catch (q) { return ""; } },
nomeArq: function (o, p) { return (c() && c().arqBase ? c().arqBase() : String(o && o.nome || "obra").replace(/[^\w.-]+/g, "-")) + "-" + p; },
baixar: function (o, p, q) { return c() ? c().baixar(o, p, q) : false; },
marcar: function (o, p, q, r, s) {
var t = b().registrar(this.todos(), { obraId: o, marca: p, etapa: q, qtd: r, desfazer: !!s, por: k() });
if (!t.ok) { g(t.erro, "erro"); return t; }
if (t.registro) {
var u = !!(a.Store && Store.salvar(j(), b().ENTIDADE, t.registro));
t.salvou = u;
if (!u) { g("Não consegui gravar o registro (armazenamento cheio?).", "erro"); return t; }
}
var v = b().nomeEtapa(q);
g(t.acao === "igual" ? p + ": " + v + " já estava registrado." : p + ": " + v + (t.acao === "desfez" ? " desfeito" : " registrado") + (t.foraDeOrdem ? " (fora de ordem — fica escrito)" : "") + ".", t.foraDeOrdem ? "aviso" : "ok");
this.ultimo = { tipo: "marcar", resultado: t };
return t;
},
etiquetas: function () {
var o = this, p = this.obraAtual();
if (!b()) { g("O controle de produção não carregou (js/metalproducao.js).", "erro", 8000); return; }
if (!p) { g("Abra uma obra antes: o QR leva o código da obra.", "aviso"); return; }
var q = c() && c().estado ? c().estado() : null; if (!q) { g("Abra o modelador primeiro.", "aviso"); return; }
var r = a.BimMetalFab; if (!r) { g("A fabricação da Metálica não carregou (js/metalfab.js).", "erro", 8000); return; }
var s = r.listas(q), t = b().itensDoModelo(s, p.id);
if (!t.length) { g("Não há peça de aço numerada no modelo para etiquetar.", "aviso"); return; }
var u = b().sincronizar(t, this.todos());
if (u.gravar.length) {
var v = a.Store && Store.salvarVarios ? Store.salvarVarios(j(), b().ENTIDADE, u.gravar) : 0;
if (!v) { g("Não consegui cadastrar as marcas da obra (armazenamento cheio?).", "erro"); return; }
}
this.ultimo = { tipo: "etiquetas", obraId: p.id, itens: t, sincronizacao: u, base: this.base() };
var w = this.base() ? "" : '<p style="font-size:12px;color:#a86a10">Sem endereço do app neste aparelho: o QR leva só o texto "orcapro-metalprod:…" (o leitor do OrçaPRO entende, a câmera do celular não abre sozinha).</p>';
var x = '<p style="font-size:12.5px;margin:0 0 8px">Obra <b>' + e(p.nome) + "</b>: <b>" + t.length + "</b> etiqueta(s) — " + t.filter(function (y) { return y.kind === "peca"; }).length + " de peça e " + t.filter(function (y) { return y.kind === "conjunto"; }).length + " de conjunto soldado. Marcas cadastradas agora: " + u.novos + " nova(s), " + u.mudados + " atualizada(s), " + u.iguais + " já estavam iguais (o que já foi marcado na produção não muda).</p>" +
'<p class="muted" style="font-size:12px;margin:0 0 6px">Cada QR abre a marca no OrçaPRO do celular (mesma conta, sincronização ligada) para marcar a etapa cumprida. Baixe a folha, abra e use <b>Imprimir / salvar em PDF</b>.</p>' + w +
'<div data-mp="res-etiquetas"></div>';
UI.modal("Etiquetas de produção com QR", x, [
{ texto: "Baixar folha de etiquetas (HTML)", classe: "primary", onClick: function () { o.etiquetasHtml(); } },
{ texto: "Abrir o acompanhamento", onClick: function () { UI.fecharModal(); o.acompanhar(); } },
{ texto: "Fechar", onClick: function () { UI.fecharModal(); } }]);
h("Etiquetas de produção: " + t.length + " marca(s) cadastrada(s) na obra.");
},
etiquetasHtml: function () {
var o = this.ultimo && this.ultimo.tipo === "etiquetas" ? this.ultimo : null, p = this.obraAtual(); if (!o || !p) return;
var q = b().etiquetasHtml(o.itens, { obraNome: p.nome, base: o.base });
var r = this.nomeArq(p, "etiquetas-producao.html"); this.baixar(r, q, "text/html;charset=utf-8");
this.ultimo.html = r;
g("Folha de etiquetas: " + o.itens.length + " etiqueta(s) — " + r + ". Abra e use Imprimir / salvar em PDF.", "ok", 9000);
},
acompanhar: function (o) {
var p = this, q = o ? { id: o, nome: this.nomeDaObra(o) } : this.obraAtual();
if (!b()) { g("O controle de produção não carregou (js/metalproducao.js).", "erro", 8000); return; }
if (!q) { g("Abra uma obra para ver a produção dela.", "aviso"); return; }
this._obra = q;
var r = '<div style="display:flex;gap:8px;flex-wrap:wrap;margin:0 0 8px;align-items:end">' +
'<label style="font-size:12px">Buscar<br><input data-mp-f="texto" placeholder="marca ou perfil" value="' + e(this._filtro.texto) + '"></label>' +
'<label style="font-size:12px">Tipo<br><select data-mp-f="kind"><option value="">Todos</option><option value="peca">Peças</option><option value="conjunto">Conjuntos soldados</option></select></label>' +
'<label style="font-size:12px">Etapa<br><select data-mp-f="etapa"><option value="">—</option>' + b().ETAPAS.map(function (s) { return '<option value="' + s[0] + '">' + e(s[1]) + "</option>"; }).join("") + "</select></label>" +
'<label style="font-size:12px">Situação<br><select data-mp-f="estado"><option value="">—</option><option value="feito">Concluída</option><option value="falta">Falta</option></select></label>' +
'<button class="btn sm" data-mp-acao="filtrar">Filtrar</button><button class="btn sm" data-mp-acao="limpar">Limpar</button></div>' +
'<div data-mp="res-acomp"></div>';
UI.modal("Produção por QR — " + q.nome, r, [
{ texto: "Baixar .xlsx", classe: "primary", onClick: function () { p.xlsx(); } },
{ texto: "Atualizar", onClick: function () { p._acomp(true); } },
{ texto: "Fechar", onClick: function () { UI.fecharModal(); } }]);
this._acomp(false);
},
_lerFiltro: function () {
var o = this._filtro;
["texto", "kind", "etapa", "estado"].forEach(function (p) { var q = i('[data-mp-f="' + p + '"]'); if (q && q.value != null) o[p] = q.value; });
return o;
},
_acomp: function (o) {
var p = o ? this._lerFiltro() : this._filtro, q = this._obra; if (!q) return null;
var r = b().progresso(this.todos(), q.id), s = b().filtrar(r.linhas, p);
this.ultimo = { tipo: "acompanhamento", progresso: r, linhas: s, filtro: JSON.parse(JSON.stringify(p)) };
var t = b().ETAPAS, u = i('[data-mp="res-acomp"]'); if (!u) return r;
function v(x, y) { return "<tr style=\"font-weight:600\"><td colspan=\"3\">" + x + " — " + b().br(y.pesoTotal, 1) + " kg (" + y.marcas + " marca(s))</td>" + t.map(function (z) { return '<td class="num">' + b().br(y.etapas[z[0]].pct, 1) + " %</td>"; }).join("") + '<td class="num">' + b().br(y.pctGeral, 1) + " %</td><td></td></tr>"; }
var w = s.map(function (x) {
return '<tr data-mp-marca="' + e(x.marca) + '"><td><b>' + e(x.marca) + "</b></td><td>" + e(x.descricao) + '</td><td class="num">' + x.qtd + "</td>" +
t.map(function (y) { var z = x.etapas[y[0]]; return '<td class="num" title="' + e(z.por ? z.por + " — " + l(z.em) : "") + '"' + (z.completa ? ' style="background:rgba(22,163,74,.15)"' : "") + ">" + (z.qtd ? b().br(z.pct, 0) + " %" : "—") + "</td>"; }).join("") +
'<td class="num"><b>' + b().br(x.pctPeso, 0) + ' %</b></td><td>' + (x.proxima ? '<button class="btn sm" data-mp-acao="avancar" data-mp-m="' + e(x.marca) + '" data-mp-e="' + x.proxima + '">Marcar ' + e(b().nomeEtapa(x.proxima)) + "</button>" : "concluída") + "</td></tr>";
}).join("");
u.innerHTML = '<table class="tbl tbl-compacta" data-mp="tab-acomp" style="' + m + '"><thead><tr><th>Marca</th><th>Descrição</th><th class="num">Qtd</th>' + t.map(function (x) { return '<th class="num">' + e(x[1]) + "</th>"; }).join("") + '<th class="num">Avanço</th><th>Próxima</th></tr></thead><tbody>' +
w + (r.pecas.marcas ? v("Peças", r.pecas) : "") + (r.conjuntos.marcas ? v("Conjuntos soldados", r.conjuntos) : "") + "</tbody></table>" +
(s.length ? "" : '<p class="muted" style="font-size:12px">' + (r.linhas.length ? "Nenhuma marca no filtro." : "Nenhuma marca cadastrada nesta obra: gere as etiquetas pelo modelo (Metálica › Fabricação › Etiquetas de produção).") + "</p>") +
'<p class="muted" style="font-size:11px;margin:6px 0 0">% = peso concluído ÷ peso total (peças e conjuntos têm totais separados: o conjunto é feito das peças). Avanço = média das 6 etapas. Passe o mouse numa etapa para ver quem marcou e quando.</p>';
this._ligar(u);
return r;
},
_ligar: function (o) {
var p = this;
if (!o || !o.addEventListener || o._mpLigado) return; o._mpLigado = true;
o.addEventListener("click", function (q) {
var r = q.target && q.target.closest ? q.target.closest("[data-mp-acao]") : null; if (!r) return;
if (r.getAttribute("data-mp-acao") === "avancar") { p.marcar(p._obra.id, r.getAttribute("data-mp-m"), r.getAttribute("data-mp-e")); p._acomp(false); }
});
},
xlsx: function () {
var o = this._obra || this.obraAtual(); if (!o) return;
var p = b().progresso(this.todos(), o.id), q = this, r = this.nomeArq(o, "producao-acompanhamento.xlsx");
var s = function () {
b().xlsx(p, a.ExcelJS, { obra: o.nome }).xlsx.writeBuffer().then(function (t) {
q.baixar(r, t, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
q.ultimo = { tipo: "acompanhamento", progresso: p, xlsx: r };
g("Acompanhamento da produção: " + p.linhas.length + " marca(s) — " + r + ".", "ok", 8000);
}, function (t) { g("Não gerei a planilha: " + (t && t.message ? t.message : t), "erro"); });
};
if (a.ExcelJS) s(); else if (a.ExcelOrc && ExcelOrc.ensureExcelJS) ExcelOrc.ensureExcelJS(s); else g("O gerador de Excel não carregou.", "erro");
},
abrirPeca: function (o, p) {
var q = this, r = this.todos(), s = b().progresso(r, o), t = null;
s.linhas.forEach(function (y) { if (y.marca === p) t = y; });
if (!t) { g("A marca " + p + " não está neste aparelho. Confira se é a mesma conta e se a sincronização está ligada; no escritório, gere as etiquetas pelo modelo.", "aviso", 12000); return false; }
this._obra = { id: o, nome: this.nomeDaObra(o) };
var u = t.proxima, v = b().ETAPAS;
var w = '<p style="margin:0 0 4px"><b style="font-size:20px">' + e(t.marca) + "</b> — " + e(t.descricao) + '</p><p class="muted" style="font-size:12px;margin:0 0 8px">' + e(this._obra.nome) + " · " + t.qtd + " un · " + b().br(t.pesoUnit, 1) + " kg/un · avanço " + b().br(t.pctPeso, 0) + " %</p>" +
'<label style="font-size:12px">Quantas peças desta etapa? <input data-mp-q="qtd" value="' + t.qtd + '" inputmode="numeric" style="width:70px"></label>' +
'<table class="tbl tbl-compacta" data-mp="tab-peca" style="' + m + '"><tbody>' + v.map(function (y) {
var z = t.etapas[y[0]];
return '<tr data-mp-etapa="' + y[0] + '"><td>' + (z.completa ? "✔" : (z.qtd ? "◐" : "○")) + " <b>" + e(y[1]) + "</b>" + (z.qtd ? " — " + z.qtd + "/" + t.qtd + (z.por ? '<br><span class="muted" style="font-size:11px">' + e(z.por) + " · " + e(l(z.em)) + "</span>" : "") : "") + "</td>" +
'<td style="text-align:right"><button class="btn sm' + (y[0] === u ? " primary" : "") + '" data-mp-acao="marcar" data-mp-e="' + y[0] + '">' + (z.completa ? "Marcar de novo" : "Marcar") + "</button>" +
(z.qtd ? ' <button class="btn sm" data-mp-acao="desfazer" data-mp-e="' + y[0] + '">Desfazer</button>' : "") + "</td></tr>";
}).join("") + "</tbody></table>";
UI.modal("Produção — " + t.marca, w, [{ texto: "Fechar", onClick: function () { UI.fecharModal(); } }]);
this.ultimo = { tipo: "peca", obraId: o, marca: p, linha: t };
var x = i('[data-mp="tab-peca"]');
if (x && x.addEventListener && !x._mpLigado) {
x._mpLigado = true;
x.addEventListener("click", function (y) {
var z = y.target && y.target.closest ? y.target.closest("[data-mp-acao]") : null; if (!z) return;
var A = i('[data-mp-q="qtd"]'), B = A ? A.value : null;
q.marcar(o, p, z.getAttribute("data-mp-e"), B, z.getAttribute("data-mp-acao") === "desfazer");
q.abrirPeca(o, p);
});
}
return true;
},
abrirPorQr: function (o) {
var p = b() ? b().lerQr(o) : null; if (!p) return false;
return this.abrirPeca(p.obraId, p.marca);
},
esperarQr: function () {
var o = this, p = ""; try { p = String(a.location && a.location.hash || ""); } catch (r) { p = ""; }
if (!/#metalprod=/.test(p)) return false;
var q = 0;
(function r() {
q++;
var s = false;
try { s = !!(a.Auth && Auth.usuario && Auth.usuario() && a.UI && UI.modal && a.Store && Store.listar && !(Store.naoCarregada && Store.naoCarregada(j(), b().ENTIDADE))); } catch (t) { s = false; }
if (s) { o.abrirPorQr(p); return; }
if (q < 60) setTimeout(r, 500);
else g("Entre no OrçaPRO com a conta da empresa para abrir a marca do QR.", "aviso", 10000);
})();
return true;
}
};
a.MetalProducaoUI = n;
if (typeof module !== "undefined" && module.exports) module.exports = n;
try { if (typeof window !== "undefined" && window.location && /#metalprod=/.test(window.location.hash || "")) setTimeout(function () { n.esperarQr(); }, 0); } catch (o) {}
try { if (typeof window !== "undefined" && window.addEventListener) window.addEventListener("hashchange", function () { try { if (/#metalprod=/.test(window.location.hash || "")) n.esperarQr(); } catch (o) {} }); } catch (o) {}
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
