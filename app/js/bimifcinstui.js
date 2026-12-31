/*RA:3510b8f1f06198257d8661082183189d:98363155375a835919ae57bdf5e52343*/
(function (a) {
"use strict";
var b = 30;
function c() { return a.BIM || null; }
function d() { return a.BimIfcInst || null; }
function e(k) { return String(k == null ? "" : k).replace(/[&<>"]/g, function (l) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[l]; }); }
function f(k) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(k); } catch (l) {} }
function g(k, l) { try { if (a.UI && a.UI.toast) a.UI.toast(k, l || "info"); } catch (m) {} }
function h(k, l) { var m = Math.pow(10, l == null ? 1 : l); return String(Math.round(k * m) / m).replace(".", ","); }
function i() { return (a.performance && a.performance.now) ? a.performance.now() : Date.now(); }
var j = {
_res: null, _els: [], _lista: [], _i: 0, _cancelar: false, _ocupado: false, _aceitar: {}, _ultimo: null,
analisar: function (k, l) {
k = k || {};
var m = c(), n = d(), o = this;
if (!n || !n.analisar) { f("O motor de conversão (js/bimifcinst.js) não carregou."); if (l) l(null, "motor"); return false; }
if (!m || !m.ifcInstLista || !m.ifcInstAdapt) { f("Abra o BIM para converter."); if (l) l(null, "bim"); return false; }
if (this._ocupado) { f("Já estou analisando — aguarde ou cancele."); return false; }
this._lista = m.ifcInstLista(); this._i = 0; this._cancelar = false; this._ocupado = true; this._res = null; this._els = [];
var p = this._lista.length, q = {};
if (!p) { this._ocupado = false; if (l) l(null, "vazio"); return true; }
try {
var r = {};
this._lista.forEach(function (t) { (r[t.mid] = r[t.mid] || {})[t.id] = 1; });
Object.keys(r).forEach(function (t) {
var u = m.ifcInstAdapt(+t);
q[t] = { adapt: u, escala: u.escala, idx: n.indice(u, { so: r[t] }) };
});
} catch (t) { o._ocupado = false; f("Falhou ao ler as propriedades do IFC: " + t.message); if (l) l(null, "erro"); return false; }
function s() {
if (o._cancelar) { o._ocupado = false; if (l) l(null, "cancelado"); return; }
var t = i();
while (o._i < p && i() - t < b) {
var u = o._lista[o._i++], v = null;
try { v = m.ifcInstPeca(u.uid); } catch (x) { v = null; }
if (v) {
var w = q[v.mid];
try { o._els.push(n.prepararPeca(w.adapt, w.idx, w.escala, v)); } catch (x) { }
}
}
if (typeof k.progresso === "function") { try { k.progresso(o._i, p); } catch (x) {} }
if (o._i < p) { a.setTimeout(s, 0); return; }
try { o._res = n.analisar(o._els); } catch (x) { o._ocupado = false; f("Falhou ao analisar: " + x.message); if (l) l(null, "erro"); return; }
o._ocupado = false;
if (l) l(o._res);
}
a.setTimeout(s, 0);
return true;
},
plano: function () { return this._res ? d().gerarOps(this._res, { aceitar: this._aceitar }) : null; },
aplicar: function () {
var k = c(), l = this.plano();
if (!l || !l.lote) { f("Nada a converter com as classes marcadas."); return { ok: false, erro: "vazio" }; }
var m = false;
try { m = !!(k && k.editarLote && k.editarLote(l.lote)); } catch (q) { m = false; }
if (!m) { var n = "O editor recusou a conversão (nada mudou)."; f(n); return { ok: false, erro: n }; }
var o = [];
Object.keys(l.criadas).forEach(function (q) { o.push(l.criadas[q] + " " + (d().ROTULO[q] || q).toLowerCase()); });
var p = "Instalações convertidas: " + o.join(", ") + ". " + l.ocultados + " peça(s) do IFC ocultada(s) (Ctrl+Z desfaz tudo e o IFC volta).";
f(p); g(p, "info");
this._ultimo = { ok: true, criadas: l.criadas, ocultados: l.ocultados, metros: l.metros, pendencias: l.pendencias, lote: l.lote.id };
return this._ultimo;
},
_q: function (k) { return a.document.querySelector('[data-ci="' + k + '"]'); },
abrir: function () {
var k = a.UI, l = this, m = c();
if (!k || !k.modal || !m) return false;
if (m.editarEstado && !m.editarEstado()) { try { m.editar(true); } catch (p) {} }
var n = m.ifcInstLista ? m.ifcInstLista() : [];
if (!n.length) {
k.modal("Instalações do IFC", '<p style="font-size:13px;margin:0 0 6px">Não há eletroduto, eletrocalha, tubo, caixa, luminária nem quadro de IFC nos modelos abertos.</p>' +
'<p class="muted" style="font-size:12.5px;margin:0">Este comando troca as instalações de um IFC (por exemplo, o do QiBuilder) por peças editáveis do modelador. Abra um IFC de instalações e tente de novo.</p>',
[{ texto: "Entendi", classe: "primary", onClick: function () { k.fecharModal(); } }]);
f("Nenhuma instalação de IFC nos modelos abertos."); return true;
}
var o = '<div style="min-width:340px;font-size:13px"><p style="margin:0 0 8px" data-ci="txt">Lendo ' + n.length + ' peças de instalação do IFC…</p>' +
'<div style="height:10px;border-radius:6px;background:var(--borda,#d0d5dd);overflow:hidden" role="progressbar" aria-valuemin="0" aria-valuemax="100"><div data-ci="barra" style="height:100%;width:0%;background:var(--primaria,#2d6a9c);transition:width .1s"></div></div>' +
'<p class="muted" style="margin:8px 0 0;font-size:12px">A página continua livre. Nada é gravado antes de você confirmar.</p></div>';
k.modal("Analisando as instalações do IFC", o, [{ texto: "Cancelar", classe: "ghost", onClick: function () { l._cancelar = true; k.fecharModal(); f("Conversão cancelada: nada mudou."); } }]);
this.analisar({
progresso: function (p, q) {
var r = l._q("barra"), s = l._q("txt"); if (r) r.style.width = Math.round(100 * p / q) + "%";
if (s) s.textContent = "Lendo a geometria e as propriedades: " + p + " de " + q + " peças…";
}
}, function (p, q) {
if (!p) { if (q !== "cancelado") { try { k.fecharModal(); } catch (r) {} } return; }
l._previa();
});
return true;
},
_linha: function (k) {
var l = this._res, m = l.porClasse[k], n = l.itens.filter(function (r) { return r.classe === k; }), o = n.filter(function (r) { return r.conf !== "baixa"; })[0] || n[0], p = [];
if (m.alta) p.push("alta " + m.alta); if (m.media) p.push("média " + m.media); if (m.baixa) p.push("baixa " + m.baixa + " (não aplica)");
var q = n.slice(0, 40).map(function (r) {
return "<li><b>" + e(r.conf) + "</b>" + (r.conf === "baixa" ? " — <i>não aplica</i>" : "") + " — " + e(r.nome || r.tipoNome) + ": " + e(r.motivo) + "</li>";
}).join("") + (n.length > 40 ? "<li>… e mais " + (n.length - 40) + "</li>" : "");
return '<tr><td><input type="checkbox" data-ci="cat-' + k + '" ' + (m.aplicaveis ? "checked" : "disabled") + ' aria-label="Converter ' + e(l.ROTULO[k].toLowerCase()) + '"></td>' +
'<td><b>' + e(l.ROTULO[k]) + '</b></td><td style="white-space:nowrap;padding:0 12px">' + m.aplicaveis + " de " + m.n + (m.metros ? " · " + h(m.metros, 1) + " m" : "") + '</td>' +
'<td style="font-size:12px;padding:0 12px">' + (p.join(" · ") || "—") + '</td>' +
'<td style="font-size:12px">' + (o ? e(o.motivo) : "—") + (n.length > 1 ? '<details style="margin-top:4px"><summary style="cursor:pointer">ver os itens</summary><ul style="margin:4px 0 0 16px;padding:0;max-height:140px;overflow:auto">' + q + "</ul></details>" : "") + "</td></tr>";
},
_previa: function () {
var k = a.UI, l = this, m = this._res, n = m.ajuste;
var o = m.ORDEM.filter(function (u) { return m.porClasse[u].n > 0; }).map(function (u) { return l._linha(u); }).join("");
var p = m.ficam.slice(0, 60).map(function (u) { return "<li>" + e(u.nome || u.tipoNome || u.classeIfc) + " — " + e(u.motivo) + "</li>"; }).join("") + (m.ficam.length > 60 ? "<li>… e mais " + (m.ficam.length - 60) + "</li>" : "");
var q = !n.ok ? '<p style="margin:0 0 8px;color:var(--erro,#b42318)"><b>Nada será convertido:</b> ' + e(n.motivo) + ".</p>" : "";
var r = '<div data-modal-largo="1" style="font-size:13px">' + q +
'<p style="margin:0 0 8px">Li <b>' + m.total + '</b> peças de instalação do IFC. Diâmetro, material, circuito e potência saem do próprio arquivo; a posição foi conferida contra a malha desenhada' +
(n.ok ? " (diferença máxima " + h(n.residuoMax * 100, 1) + " cm)" : "") + '. O que não bate com segurança <b>fica como IFC</b> — nunca chuto.</p>' +
'<table class="tabela" style="width:100%;border-collapse:collapse"><thead><tr><th></th><th style="text-align:left;padding:0 8px">O que vira</th><th style="padding:0 12px">Peças</th><th style="text-align:left;padding:0 12px">Confiança</th><th style="text-align:left;padding:0 8px">Exemplo e motivo</th></tr></thead><tbody>' +
(o || '<tr><td colspan="5" class="muted">Nada reconhecido com segurança neste modelo.</td></tr>') + '</tbody></table>' +
'<div data-ci="resumo" class="muted" style="margin:8px 0;font-size:12.5px" aria-live="polite"></div>' +
(p ? '<details><summary style="cursor:pointer">Fica como IFC (' + m.ficam.length + ')</summary><ul style="margin:4px 0 0 16px;padding:0;font-size:12px;max-height:200px;overflow:auto">' + p + "</ul></details>" : "") +
'<div data-ci="pend"></div>' +
'<p class="muted" style="margin:8px 0 0;font-size:12px">O arquivo IFC original <b>não é alterado</b>: as peças trocadas ficam ocultas, e <b>Ctrl+Z desfaz a conversão inteira</b>.</p></div>';
k.modal("Instalações do IFC", r, [
{ texto: "Cancelar", classe: "ghost", onClick: function () { k.fecharModal(); f("Conversão: nada mudou."); } },
{ texto: "Converter", classe: "primary", onClick: function () { l._confirmar(); } }
]);
var s = a.document.querySelector(".modal [data-modal-largo]");
function t() {
var u = {}; m.ORDEM.forEach(function (v) { var w = l._q("cat-" + v); if (w) u[v] = !!w.checked; });
l._aceitar = u; l._resumo();
}
if (s) s.addEventListener("change", t);
t();
},
_resumo: function () {
var k = this.plano(), l = this._q("resumo"), m = this._q("pend"), n = a.document.querySelector("#modal-footer .primary");
if (!k) return;
var o = []; Object.keys(k.criadas).forEach(function (q) { o.push(k.criadas[q] + " " + (d().ROTULO[q] || q).toLowerCase()); });
var p = []; if (k.metros.eletroduto) p.push(h(k.metros.eletroduto) + " m de eletroduto"); if (k.metros.eletrocalha) p.push(h(k.metros.eletrocalha) + " m de eletrocalha"); if (k.metros.tubo) p.push(h(k.metros.tubo) + " m de tubo");
if (l) l.innerHTML = k.lote ? "Vai criar <b>" + e(o.join(", ")) + "</b>" + (p.length ? " (" + e(p.join(", ")) + ")" : "") + " e ocultar <b>" + k.ocultados + "</b> peça(s) do IFC" + (k.conexoesOcultadas ? ", " + k.conexoesOcultadas + " delas conexões (o BIM gera as suas)" : "") + "." : "Nada marcado para converter.";
if (m) m.innerHTML = k.pendencias.length ? '<details open style="margin-top:6px"><summary style="cursor:pointer"><b>Pendências (' + k.pendencias.length + ')</b></summary><ul style="margin:4px 0 0 16px;padding:0;font-size:12px">' + k.pendencias.map(function (q) { return "<li>" + e(q) + "</li>"; }).join("") + "</ul></details>" : "";
if (n) { n.disabled = !k.lote; n.textContent = k.lote ? "Converter " + k.ocultados + " peça(s)" : "Converter"; }
},
_confirmar: function () {
var k = this, l = a.document.querySelector("#modal-footer .primary");
if (l) { l.disabled = true; l.textContent = "Gravando…"; }
f("Gravando a conversão…");
a.setTimeout(function () {
var m = k.aplicar();
if (!m.ok) { if (l) { l.disabled = false; l.textContent = "Converter"; } g(m.erro || "Não foi possível converter.", "erro"); return; }
var n = a.UI, o = Object.keys(m.criadas).map(function (p) { return "<li>" + e(m.criadas[p] + " " + (d().ROTULO[p] || p).toLowerCase()) + "</li>"; });
n.modal("Conversão concluída", '<div style="font-size:13px"><p style="margin:0 0 6px">Criei:</p><ul style="margin:0 0 8px 18px;padding:0">' + o.join("") + '</ul><p style="margin:0">E ocultei <b>' + m.ocultados + '</b> peça(s) do IFC, num único passo. <b>Ctrl+Z</b> desfaz tudo e o IFC volta.</p>' +
(m.pendencias.length ? '<p style="margin:8px 0 0"><b>Pendências:</b></p><ul style="margin:4px 0 0 18px;padding:0;font-size:12px">' + m.pendencias.map(function (p) { return "<li>" + e(p) + "</li>"; }).join("") + "</ul>" : "") + "</div>",
[{ texto: "Fechar", classe: "primary", onClick: function () { n.fecharModal(); } }]);
}, 30);
},
registrar: function (k) {
var l = a.BimRibbon, m = this;
if (!k) return false;
var n = "Troca o eletroduto, a eletrocalha, a caixa, a luminária, o quadro e o tubo de um IFC de instalações (o do QiBuilder, por exemplo) por peças editáveis, lendo o diâmetro, o material, o circuito e a potência que o arquivo já traz. Mostra o que vira o quê, com a confiança, e só grava o que você confirmar — um lote, Ctrl+Z desfaz tudo.";
if (l && l.acrescentar) {
try { l.acrescentar("instalacoes", "Instalações", "Projeto elétrico", [{ id: "ifc-instalacoes", rotulo: "Instalações\ndo IFC", icone: "ciclo", grande: true, dica: n }]); } catch (o) {}
try { l.acrescentar("instalacoes", "Instalações", "Hidrossanitário", [{ id: "ifc-instalacoes-hid", rotulo: "Instalações\ndo IFC", icone: "ciclo", dica: n }]); } catch (o) {}
}
k["ifc-instalacoes"] = function () { m.abrir(); return true; };
k["ifc-instalacoes-hid"] = function () { m.abrir(); return true; };
return true;
}
};
a.BimIfcInstUI = j;
if (typeof module !== "undefined" && module.exports) module.exports = j;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
