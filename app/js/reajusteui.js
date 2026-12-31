/*RA:b72d1487af88fa34e4155edf46f0108c:3cff98be3a3a517ec5b2f8feb4cd8e93*/
(function (a) {
"use strict";
function b(n) { return n == null ? "" : String(n); }
function c(n) { return b(n).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function d(n) { return a.document ? a.document.getElementById(n) : null; }
function e(n) { return (n < 10 ? "0" : "") + n; }
function f(n) { return n.getFullYear() + "-" + e(n.getMonth() + 1); }
function g(n) { return a.Util && Util.fmtMoeda ? Util.fmtMoeda(n) : b(n); }
function h(n) { return n.toFixed(4).replace(".", ",") + "%"; }
function i(n) { var o = new Date(n); return e(o.getDate()) + "/" + e(o.getMonth() + 1) + "/" + o.getFullYear() + " " + e(o.getHours()) + ":" + e(o.getMinutes()); }
function j(n, o, p) {
var q = a.ReajusteIndice, r = q.SERIES[o];
if (!n.ok) return '<div style="border:1px solid #c00000;color:#c00000;padding:8px;font-size:12.5px"><b>Não deu para calcular.</b> ' + c(n.erro) + '</div>';
var s = '<div style="font-size:13px;margin:8px 0"><b>Fator acumulado: ' + n.fator.toFixed(6).replace(".", ",") + '</b> (' + h(n.pct) + ' de ' + n.meses[0].mes + ' a ' + n.mesAlvo + ')</div>' +
'<div class="muted" style="font-size:12px;margin-bottom:6px">' + c(n.regra) + '</div>' +
'<div style="overflow:auto;max-height:26vh"><table class="tbl" style="font-size:12px"><thead><tr><th>Mês</th><th class="num">Variação</th><th class="num">Acumulado</th></tr></thead><tbody>' +
n.meses.map(function (t) { return "<tr><td>" + t.mes + '</td><td class="num">' + t.valor.toFixed(2).replace(".", ",") + '%</td><td class="num">' + t.acumulado.toFixed(6).replace(".", ",") + "</td></tr>"; }).join("") +
"</tbody></table></div>" +
'<p class="muted" style="font-size:12px;margin:8px 0 0">Fonte: Banco Central do Brasil — SGS, série ' + r.codigo + " (" + c(r.nome) + ", " + c(r.orgao) + "). " +
(p && p.url ? '<a href="' + c(p.url) + '" target="_blank" rel="noopener">abrir a série na fonte</a>. ' : "") +
(p ? "Consultada em " + i(p.baixadoEm) + (p.deCache ? " (guardada neste computador" + (p.velho ? " — <b>sem internet, dado possivelmente desatualizado</b>" : "") + ")" : "") + "." : "") + "</p>";
return s;
}
function k(n) {
var o = a.UI, p = a.ReajusteIndice;
if (!o || !p) return;
var q = { calc: null, serie: "ipca", fonte: null, ocupado: false };
var r = new Date(), s = f(new Date(r.getFullYear(), r.getMonth() - 2, 1));
var t = n.baseSugerida && p.mesOk(n.baseSugerida) ? n.baseSugerida : f(new Date(r.getFullYear() - 1, r.getMonth() - 2, 1));
var u = Object.keys(p.SERIES).map(function (C) { return '<option value="' + C + '">' + c(p.SERIES[C].nome) + " (" + c(p.SERIES[C].orgao) + ") — SGS " + p.SERIES[C].codigo + "</option>"; }).join("");
var v = n.introHtml +
'<div style="display:flex;gap:10px;flex-wrap:wrap;align-items:flex-end;margin:10px 0">' +
'<label style="flex:1 1 220px"><span style="font-size:12px;color:#64748b">Índice</span><select id="ri-idx" style="width:100%">' + u + "</select></label>" +
'<label><span style="font-size:12px;color:#64748b">Mês-base (data-base do preço)</span><input type="month" id="ri-base" value="' + t + '"></label>' +
'<label><span style="font-size:12px;color:#64748b">Mês-alvo (último índice a aplicar)</span><input type="month" id="ri-alvo" value="' + s + '"></label></div>' +
'<details style="margin:4px 0;font-size:12.5px"><summary>Sem internet? Cole a série do Banco Central</summary>' +
'<textarea id="ri-cola" rows="3" style="width:100%" placeholder="Uma linha por mês: 2025-02;1,31 — ou o JSON baixado da fonte"></textarea></details>' +
'<div id="ri-res" class="muted" style="font-size:13px">Escolha o índice e os meses e clique em <b>Calcular fator</b>. Nada é baixado antes disso.</div>';
function w() { q.calc = null; var C = d("ri-res"); if (C) C.innerHTML = "Dados alterados — clique em <b>Calcular fator</b> de novo."; }
function x() {
if (q.ocupado) return;
var C = (d("ri-idx") || {}).value || "ipca", D = (d("ri-base") || {}).value, E = (d("ri-alvo") || {}).value, F = d("ri-res");
if (!p.mesOk(D) || !p.mesOk(E)) { F.innerHTML = j({ ok: false, erro: "Informe o mês-base e o mês-alvo." }, C); return; }
if (E <= D) { F.innerHTML = j({ ok: false, erro: "O mês-alvo precisa ser depois do mês-base." }, C); return; }
var G = b((d("ri-cola") || {}).value).replace(/^\s+|\s+$/g, "");
q.ocupado = true; F.textContent = "Consultando o Banco Central…";
var H;
if (G) { var I = p.lerSerie(G); H = I.pontos.length ? a.Promise.resolve({ pontos: I.pontos, fonte: { url: "", baixadoEm: new Date().getTime(), deCache: true, velho: false, colada: true } }) : a.Promise.reject(new Error("Não entendi a série colada.")); }
else H = p.obterSerie(C, D, E);
H.then(function (J) {
q.ocupado = false; q.serie = C; q.fonte = J.fonte;
q.calc = p.fatorAcumulado(J.pontos, D, E);
var K = j(q.calc, C, J.fonte);
if (J.fonte && J.fonte.colada) K += '<p class="muted" style="font-size:12px">Série colada por você — a fonte não foi consultada.</p>';
F.innerHTML = K;
}, function (J) {
q.ocupado = false; q.calc = null;
F.innerHTML = j({ ok: false, erro: J && J.message ? J.message : "falha desconhecida" }, C);
});
}
var y = [{ texto: "Fechar", classe: "ghost", onClick: function () { o.fecharModal(); } }].concat(n.botoesExtra ? n.botoesExtra(q) : []);
y.push({ texto: "Calcular fator", classe: "ghost", onClick: x });
y.push({ texto: n.rotuloAplicar, classe: "primary", onClick: function () { if (!q.calc || !q.calc.ok) { o.toast("Calcule o fator antes.", "erro"); return; } n.aplicar(q); } });
o.modal(n.titulo, v, y);
var z = d("modal-bg");
if (z) { var A = z.querySelectorAll("select,input"), B; for (B = 0; B < A.length; B++) A[B].addEventListener("change", w); }
}
function l(n) {
var o = n && n.orcAtual, p = a.ReajusteIndice, q = a.UI;
if (!o) return;
var r = b(o.competenciaSinapi).slice(0, 7);
var s = '<p style="font-size:13px;margin-top:0">Reajusta o <b>custo unitário</b> dos itens pelo índice oficial acumulado entre a data-base dos preços e o mês-alvo. Você confere a conta mês a mês antes de aplicar, e dá para <b>desfazer</b> depois.</p>' +
(o.reajusteIndice ? '<p style="border:1px solid #b45309;color:#b45309;padding:6px;font-size:12.5px">Este orçamento <b>já foi reajustado</b> em ' + c(b(o.reajusteIndice.aplicadoEm).slice(0, 10)) + " por " + c(p.SERIES[o.reajusteIndice.indice] ? p.SERIES[o.reajusteIndice.indice].nome : "") + " (fator " + Number(o.reajusteIndice.fator).toFixed(6).replace(".", ",") + "). Desfaça antes de aplicar outro.</p>" : "");
k({
titulo: "Reajustar o orçamento por índice", introHtml: s, baseSugerida: r, rotuloAplicar: "Aplicar ao orçamento",
botoesExtra: function () {
return o.reajusteIndice ? [{ texto: "Desfazer reajuste", classe: "ghost", onClick: function () {
if (!a.confirm("Desfazer o reajuste? Os custos unitários voltam ao que eram antes dele (inclusive o que você tenha editado à mão nos itens reajustados depois).")) return;
var t = p.desfazerOrcamento(o); if (!t.ok) { q.toast(t.erro, "erro"); return; }
var u = n.persistir(); q.fecharModal(); n.render();
if (n._gravou(u)) q.toast("Reajuste desfeito em " + t.itens + " item(ns).", "ok");
} }] : [];
},
aplicar: function (t) {
var u = p.planoOrcamento(o, t.calc.fator);
if (!a.confirm("Aplicar o fator " + t.calc.fator.toFixed(6).replace(".", ",") + " (" + h(t.calc.pct) + ") no custo unitário de " + u.itens.length + " item(ns)?\n\nÍndice: " + p.SERIES[t.serie].nome + ", de " + t.calc.mesBase + " (base) a " + t.calc.mesAlvo + ".\nÉ possível desfazer depois.")) return;
var v = p.aplicarOrcamento(o, t.calc, t.serie, t.fonte);
if (!v.ok) { q.toast(v.erro, "erro"); return; }
var w = n.persistir(); q.fecharModal(); n.render();
if (n._gravou(w)) q.toast("Reajuste aplicado em " + v.itens + " item(ns): total de " + g(v.totalAntes) + " para " + g(v.totalDepois) + ".", "ok");
}
});
}
function m(n) {
var o = a.ReajusteIndice, p = a.UI, q = a.Gestao;
if (!q || !a.Store || !a.Auth) return;
var r = Auth.empresaId(), s = Store.obter(r, "contratos", n);
if (!s) { p.toast("Contrato não encontrado.", "erro"); return; }
var t = (a.Aditivo && Aditivo.vigente) ? Aditivo.vigente(s, Store.listar(r, "aditivos")) : { valor: Number(s.valor) || 0 };
var u = b(s.dataAssinatura || s.dataInicio || s.data).slice(0, 7);
var v = '<p style="font-size:13px;margin-top:0">Contrato <b>' + c(s.numero || "—") + "</b> · valor vigente <b>" + g(t.valor) + "</b>. O reajuste <b>não altera o contrato</b>: abre um <b>termo aditivo</b> já preenchido (valor, motivo com a série e o link da fonte), que passa pela aprovação normal. Confira a cláusula de reajuste e a data-base do contrato.</p>";
k({
titulo: "Reajustar o contrato por índice", introHtml: v, baseSugerida: u, rotuloAplicar: "Criar aditivo de reajuste",
aplicar: function (w) {
var x = o.aditivoDeContrato(t.valor, w.calc, w.serie, w.fonte);
if (!x.ok) { p.toast(x.erro, "erro"); return; }
p.fecharModal();
q.formAditivo({ contratoId: n, obraId: s.obraId || "", valor: x.valor, motivo: x.motivo, fundamento: x.fundamento });
}
});
}
a.ReajusteUI = { abrirOrcamento: l, abrirContrato: m, htmlCalculo: j };
if (typeof module !== "undefined" && module.exports) module.exports = a.ReajusteUI;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
