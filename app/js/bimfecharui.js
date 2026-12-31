/*RA:725321878d7ba010fa5420058ed82243:30d3c345ac09eea471a312f831597dd5*/
(function (a) {
"use strict";
function b() { return a.BIM || null; }
function c(j) { return Array.isArray(j) ? j : []; }
function d(j) { return String(j == null ? "" : j).replace(/[&<>"]/g, function (k) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[k]; }); }
function e(j) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(j); } catch (k) {} }
function f(j, k) { try { if (a.UI && a.UI.toast) a.UI.toast(j, k || "info"); } catch (l) {} }
function g(j, k) { var l = parseFloat(String(j == null ? "" : j).replace(",", ".")); return isFinite(l) && l > 0 && l <= 5 ? l : k; }
function h(j) { return (Math.round(j * 100) / 100).toFixed(2).replace(".", ","); }
var i = {
_seq: 0, _ultimo: null,
estado: function () { var j = b(), k = null; try { k = j && j.editarEstado ? j.editarEstado() : null; } catch (l) { k = null; } return k ? k.estado : null; },
novoId: function (j) { i._seq++; return (j || "l") + "fch" + Date.now().toString(36) + i._seq; },
selecao: function () {
var j = b(), k = [], l = {};
function m(p) { p = String(p).replace(/^edit:/, ""); if (!l[p]) { l[p] = 1; k.push(p); } }
try { var n = j && j.precisao ? j.precisao() : null; if (n && n.selecao) n.selecao().forEach(m); } catch (p) {}
try { var o = j && j.selecao ? j.selecao().uids : []; c(o).forEach(function (p) { if (/^edit:/.test(String(p))) m(p); }); } catch (p) {}
return k;
},
planejar: function (j) {
j = j || {};
var k = a.BimFechar, l = this.estado();
if (!k || !l) return { ok: false, erro: "O editor do modelo não está aberto." };
var m = j.semSelecao ? [] : (j.ids || this.selecao());
var n = k.propor(l, { dist: j.dist > 0 ? j.dist : k.DIST_PADRAO, ids: m });
return { ok: true, prop: n, linhas: k.descrever(l, n), st: l, ids: m };
},
executar: function (j) {
j = j || {};
var k = this.planejar(j), l = a.BimFechar, m = b();
if (!k.ok) { e(k.erro); this._ultimo = { ok: false, erro: k.erro, n: 0 }; return this._ultimo; }
if (!k.prop.itens.length) {
var n = "Nenhum canto aberto" + (k.ids.length ? " na seleção" : "") + " a até " + h(k.prop.dist) + " m.";
e(n); this._ultimo = { ok: true, n: 0, texto: n }; return this._ultimo;
}
var o = l.aplicar(k.st, k.prop.itens, { novoId: this.novoId });
if (!o.op || !m || !m.editarLote || !m.editarLote(o.op)) { var p = o.erro || "O editor recusou a mudança."; e(p); this._ultimo = { ok: false, erro: p, n: 0 }; return this._ultimo; }
var q = o.n + (o.n === 1 ? " canto fechado" : " cantos fechados") + " (Ctrl+Z desfaz tudo).";
e(q); f(q, "info");
this._ultimo = { ok: true, n: o.n, texto: q, itens: k.prop.itens };
return this._ultimo;
},
abrir: function () {
var j = a.UI, k = a.document, l = this;
if (!a.BimFechar || !this.estado()) { e("Abra o editor do modelo para fechar cantos."); return false; }
if (!j || !j.modal) return false;
var m = this.selecao();
var n = '<div data-bfc="dlg" style="font-size:12.5px;min-width:360px">' +
'<p style="margin:0 0 8px">' + (m.length ? "<b>" + m.length + (m.length === 1 ? " peça selecionada</b>" : " peças selecionadas</b>") : "<b>Modelo inteiro</b> (nada selecionado)") + " — acha as pontas de parede que ficaram perto de outra e não estão no canto, e leva até o encontro dos eixos (L) ou até a face (T).</p>" +
'<label style="display:flex;gap:8px;align-items:center;margin:0 0 8px">Alcance <input data-bfc="dist" inputmode="decimal" value="0,30" style="width:5em" aria-label="Alcance em metros"> m</label>' +
(m.length ? '<label style="display:flex;gap:8px;align-items:center;margin:0 0 8px"><input type="checkbox" data-bfc="todo"> Modelo inteiro (ignora a seleção)</label>' : "") +
'<div data-bfc="lista" style="max-height:220px;overflow:auto;border:1px solid var(--borda,#d0d5dd);border-radius:6px;padding:6px 8px" aria-live="polite"></div>' +
'<p class="muted" style="margin:8px 0 0">Parede desunida de propósito (Unir nos cantos = Não, Desunir geometria, ponta desligada) e parede fixada não são tocadas.</p></div>';
function o(s) { return k.querySelector('[data-bfc="' + s + '"]'); }
function p() { return { dist: g((o("dist") || {}).value, 0.3), semSelecao: !!(o("todo") && o("todo").checked), ids: m }; }
function q() {
var s = o("lista"); if (!s) return;
var t = l.planejar(p());
if (!t.ok) { s.textContent = t.erro; return; }
var u = t.linhas.length;
s.innerHTML = u ? "<b>" + u + (u === 1 ? " canto a fechar:" : " cantos a fechar:") + "</b><ul style='margin:4px 0 0 16px;padding:0'>" + t.linhas.slice(0, 14).map(function (v) { return "<li>" + d(v) + "</li>"; }).join("") + (u > 14 ? "<li>… e mais " + (u - 14) + "</li>" : "") + "</ul>" : "Nenhum canto aberto neste alcance.";
}
j.modal("Fechar cantos abertos", n, [
{ texto: "Cancelar", classe: "ghost", onClick: function () { j.fecharModal(); e("Fechar cantos: nada mudou."); } },
{ texto: "Fechar cantos", classe: "primary", onClick: function () { var s = l.executar(p()); if (s.ok) j.fecharModal(); } }
]);
var r = o("dlg");
if (r) { r.addEventListener("input", q); r.addEventListener("change", q); }
q();
return true;
},
registrar: function (j) {
var k = this;
j["fechar-cantos"] = function () { k.abrir(); return true; };
return true;
}
};
a.BimFecharUI = i;
if (typeof module !== "undefined" && module.exports) module.exports = i;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
