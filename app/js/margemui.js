/*RA:2ef8cb5e40ea8b3c1605d44173305998:ae4a1333ae9c9570a6b537a7290deb74*/
(function (a) {
"use strict";
function b(k) { return a.Util.esc(k == null ? "" : String(k)); }
function c(k) { return a.Util.fmtMoeda(k); }
function d(k, l) { return a.Util.fmtNum(k, l == null ? 2 : l) + "%"; }
function e(k) { return a.UI.el(k); }
var f = { reais: "R$", preco: "% do preço de venda", custo: "% do custo direto" };
function g(k, l, m) {
return '<tr><td>' + b(k) + '</td><td class="num">' + (m ? '<b>' + l + '</b>' : l) + '</td></tr>';
}
function h(k) {
var l = '<table class="tbl" style="margin:0 0 8px"><tbody>' +
g("Custo direto", c(k.custoDireto)) +
g("BDI" + (k.estimado ? " (percentual do orçamento)" : ""), d(k.bdiPct, 2)) +
g("Preço de venda", c(k.precoVenda)) +
g("Lucro" + (k.estimado ? " (estimado)" : ""), c(k.lucroReais), true) +
g("Lucro sobre o preço de venda" + (k.estimado ? " (estimado)" : ""), d(k.pctSobrePreco, 2)) +
g("Lucro sobre o custo direto" + (k.estimado ? " (estimado)" : ""), d(k.pctSobreCusto, 2)) +
g("Parcela de lucro (L) do BDI" + (k.estimado ? " (estimada)" : ""), d(k.L, 4)) +
'</tbody></table>';
if (k.estimado) {
l += '<div class="muted" data-margem="estimado" style="font-size:12.5px;border-left:3px solid #b45309;padding:6px 10px;margin-bottom:8px"><b>' + b(k.rotuloEstimado) + '</b></div>';
} else if (k.lucroFormula != null && Math.abs(k.lucroFormula - k.lucroReais) > 0.01) {
l += '<div class="muted" data-margem="dif-formula" style="font-size:12px;margin-bottom:8px">Pela fórmula das parcelas (custo × fator × L) o lucro seria ' + c(k.lucroFormula) +
'. A diferença de ' + c(Math.abs(k.lucroFormula - k.lucroReais)) + ' vem do preço real: o orçamento arredonda o BDI em 2 casas e trunca o preço de cada item em centavos. O valor mostrado acima é o que o preço de venda realmente deixa.</div>';
}
(k.avisos || []).forEach(function (m) { l += '<div class="muted" style="font-size:12px;margin-bottom:6px">⚠ ' + b(m) + '</div>'; });
return l;
}
function i(k) {
if (!k.ok) return '<div data-margem="erro" style="border-left:3px solid #b91c1c;padding:6px 10px;font-size:13px"><b>Não dá para chegar nesta meta.</b><br>' + b(k.motivo) + '</div>';
var l = k.antes, m = k.depois;
var n = '<table class="tbl" data-margem="resultado"><thead><tr><th></th><th class="num">Antes</th><th class="num">Depois</th></tr></thead><tbody>' +
'<tr><td>Parcela de lucro (L)</td><td class="num">' + d(l.L, 4) + '</td><td class="num">' + d(m.L, 4) + '</td></tr>' +
'<tr><td>BDI</td><td class="num">' + d(l.bdiPct, 4) + '</td><td class="num">' + d(m.bdiPct, 4) + '</td></tr>' +
'<tr><td>Preço de venda</td><td class="num">' + c(l.precoVenda) + '</td><td class="num"><b>' + c(m.precoVenda) + '</b></td></tr>' +
'<tr><td>Lucro (R$)</td><td class="num">' + c(l.lucroReais) + '</td><td class="num"><b>' + c(m.lucroReais) + '</b></td></tr>' +
'<tr><td>Lucro sobre o preço</td><td class="num">' + d(l.pctSobrePreco, 2) + '</td><td class="num">' + d(m.pctSobrePreco, 2) + '</td></tr>' +
'<tr><td>Lucro sobre o custo</td><td class="num">' + d(l.pctSobreCusto, 2) + '</td><td class="num">' + d(m.pctSobreCusto, 2) + '</td></tr>' +
'</tbody></table>';
n += '<div style="font-size:13px;margin:6px 0">Diferença no preço de venda: <b>' + (k.deltaPreco >= 0 ? "+" : "−") + c(Math.abs(k.deltaPreco)) + '</b>. ' +
'Custo direto, administração, seguro, risco, garantia, despesas financeiras e impostos não mudam: só o lucro.</div>';
if (Math.abs(m.erroReais) > 0.01) {
n += '<div class="muted" style="font-size:12px;margin-bottom:6px">Meta ' + c(m.lucroAlvo) + ' → resulta ' + c(m.lucroReais) + ' (diferença de ' + c(Math.abs(m.erroReais)) +
'): o orçamento trunca o preço de cada item em centavos, e este é o ponto mais perto que o BDI alcança.</div>';
}
if (k.semMudanca) n += '<div class="muted" style="font-size:12px;margin-bottom:6px">O orçamento já está nesta meta: aplicar não altera nada.</div>';
if (m.avisoFaixa) n += '<div data-margem="faixa" style="border-left:3px solid #b45309;padding:6px 10px;font-size:12.5px;margin-bottom:6px">⚠ ' + b(m.avisoFaixa) + '</div>';
(k.avisos || []).forEach(function (o) { n += '<div class="muted" style="font-size:12px;margin-bottom:6px">⚠ ' + b(o) + '</div>'; });
return n;
}
var j = {
_res: null, _app: null,
_lerMeta: function () {
var k = (e("mg-tipo") || {}).value || "reais", l = (e("mg-valor") || {}).value;
if (k === "reais") return { reais: l };
return { pct: l, base: k === "custo" ? "custo" : "preco" };
},
abrir: function (k, l) {
var m = this, n = k && k.orcAtual;
if (!n || typeof Margem === "undefined") { a.UI.toast("Abra um orçamento primeiro.", "erro"); return; }
m._app = k; m._res = null;
var o = Margem.lucroAtual(n);
if (!o.ok) {
a.UI.modal("Margem de lucro", '<p style="font-size:13px">' + b(o.motivo) + '</p>',
[{ texto: "Fechar", classe: "ghost", onClick: function () { a.UI.fecharModal(); } }]);
return;
}
var p = '<p class="muted" style="font-size:12.5px;margin-top:0">Quanto sobra de lucro neste preço — e o que precisa mudar no BDI para chegar ao lucro que você quer. ' +
'Fórmula do Acórdão TCU 2.622/2013: só a parcela de lucro (L) se ajusta.</p>' + h(o);
var q = [{ texto: "Fechar", classe: "ghost", onClick: function () { a.UI.fecharModal(); } }];
if (o.bloqueio) {
p += '<div data-margem="bloqueio" style="border-left:3px solid #b91c1c;padding:8px 10px;font-size:13px"><b>' + b(o.bloqueio.motivo) + '</b><br>' + b(o.bloqueio.porta) + '</div>';
if (o.bloqueio.acao === "revisao") q.push({ texto: "Criar revisão e ajustar nela", classe: "primary", onClick: function () { a.UI.fecharModal(); k.criarRevisao(n); } });
} else {
var r = (l && l.tipo) || "reais";
p += '<div class="row" style="align-items:flex-end;margin-top:8px"><div class="field"><label for="mg-tipo">Lucro desejado em</label>' +
'<select id="mg-tipo"><option value="reais"' + (r === "reais" ? " selected" : "") + '>R$ (reais)</option>' +
'<option value="preco"' + (r === "preco" ? " selected" : "") + '>% do preço de venda</option>' +
'<option value="custo"' + (r === "custo" ? " selected" : "") + '>% do custo direto</option></select></div>' +
'<div class="field"><label for="mg-valor">Meta</label><input id="mg-valor" type="text" inputmode="decimal" placeholder="Ex.: 120.000,00" value="' + b((l && l.valor) || "") + '"></div></div>' +
'<div id="mg-res" style="margin-top:8px"></div>';
q.push({ texto: "Calcular", classe: "", onClick: function () { m.calcular(); } });
q.push({ texto: "Aplicar…", classe: "primary", onClick: function () { m.confirmar(); } });
}
a.UI.modal("Margem de lucro", p, q);
if (l && l.valor) m.calcular();
},
calcular: function () {
var k = this._app && this._app.orcAtual, l = e("mg-res");
if (!k || !l) return;
this._res = Margem.resolverPorLucro(k, this._lerMeta());
this._meta = this._lerMeta();
l.innerHTML = i(this._res);
},
confirmar: function () {
var k = this, l = this._app, m = l && l.orcAtual;
if (!m) return;
if (!this._res) this.calcular();
var n = this._res;
if (!n || !n.ok) { a.UI.toast((n && n.motivo) || "Calcule uma meta válida antes de aplicar.", "erro"); return; }
var o = Margem.validar(m, n);
if (!o.ok) { a.UI.toast(o.motivo + (o.porta ? " " + o.porta : ""), "erro"); return; }
var p = n.depois, q = this._meta || {};
var r = '<p style="font-size:13px;margin-top:0">Vai gravar no orçamento <b>' + b(m.numero || "") + '</b>:</p>' +
'<ul style="font-size:13px;line-height:1.6">' +
'<li>Parcela de lucro (L): <b>' + d(n.antes.L, 4) + '</b> → <b>' + d(p.params.L, 4) + '</b></li>' +
'<li>BDI: <b>' + d(n.antes.bdiPct, 4) + '</b> → <b>' + d(p.percentual, 4) + '</b> <span class="muted">(gravado ' + a.Util.fmtNum(p.percentual, 8) + '%)</span></li>' +
'<li>Preço de venda: <b>' + c(n.antes.precoVenda) + '</b> → <b>' + c(p.precoVenda) + '</b> (' + (n.deltaPreco >= 0 ? "+" : "−") + c(Math.abs(n.deltaPreco)) + ')</li>' +
'<li>Lucro: <b>' + c(n.antes.lucroReais) + '</b> → <b>' + c(p.lucroReais) + '</b> (' + d(p.pctSobrePreco, 2) + ' do preço · ' + d(p.pctSobreCusto, 2) + ' do custo)</li></ul>';
if (n.semMudanca) r += '<p class="muted" style="font-size:12.5px">O orçamento já está nesta meta: confirmar não altera nada.</p>';
if (n.estimado) r += '<p style="font-size:12.5px;border-left:3px solid #b45309;padding:6px 10px">Este orçamento <b>só guardava o percentual</b> do BDI. Ao aplicar, as parcelas AC, S, R, G, DF e Impostos serão gravadas com os valores do modelo «' +
b(((a.CONFIG.bdiPresets[n.antes.modeloBase] || {}).nome) || "Padrão") + '» e o orçamento passa a constar como <b>com composição detalhada</b>. Confira essas parcelas na aba BDI.</p>';
if (p.avisoFaixa) r += '<p style="font-size:12.5px;border-left:3px solid #b45309;padding:6px 10px">⚠ ' + b(p.avisoFaixa) + '</p>';
if (Math.abs(p.erroReais) > 0.01) r += '<p class="muted" style="font-size:12px">Atenção: o lucro que resulta (' + c(p.lucroReais) + ') difere da meta (' + c(p.lucroAlvo) + ') em ' + c(Math.abs(p.erroReais)) + ' por causa do arredondamento do orçamento.</p>';
a.UI.modal("Confirmar a margem de lucro", r, [
{ texto: "Voltar", classe: "ghost", onClick: function () { k.abrir(l, { tipo: q.reais != null ? "reais" : (q.base === "custo" ? "custo" : "preco"), valor: q.reais != null ? q.reais : q.pct }); } },
{ texto: "Confirmar e aplicar", classe: "primary", onClick: function () { k.aplicar(); } }
]);
},
aplicar: function () {
var k = this._app, l = k && k.orcAtual, m = this._res;
if (!l || !m) return;
var n = Margem.aplicar(l, m);
if (!n.ok) { a.UI.fecharModal(); a.UI.toast(n.motivo + (n.porta ? " " + n.porta : ""), "erro"); return; }
if (!n.aplicou) { a.UI.fecharModal(); a.UI.toast(n.motivo, "ok"); return; }
var o = k.persistir(); a.UI.fecharModal();
if (!k._gravou(o)) {
l.bdi = JSON.parse(JSON.stringify(n.bdiAntes));
k.render();
var p = (l.bdi && l.bdi.percentual != null) ? a.Util.fmtNum(l.bdi.percentual, 2) : "";
a.UI.toast("Não salvei: o BDI voltou ao anterior (" + p + "%). Tente de novo.", "erro");
return;
}
k.render();
a.UI.toast("Margem aplicada: lucro de " + c(n.depois.lucroReais) + " (" + d(n.depois.pctSobrePreco, 2) + " do preço) · BDI " + d(n.depois.bdiPct, 2) + ".", "ok");
try { var q = n.depois.avisoFaixa; if (q) a.UI.toast("⚠ " + q, "erro"); } catch (r) {}
}
};
a.MargemUI = j;
if (typeof module !== "undefined" && module.exports) module.exports = j;
})(typeof window !== "undefined" ? window : globalThis);
