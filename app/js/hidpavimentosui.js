/*RA:5ba16a33c3e95cc833977e4c6d418564:5b082ea8b26ac95ac622885214b307f4*/
(function (a) {
"use strict";
function b(k) { return Array.isArray(k) ? k : []; }
function c() { return a.BIM || null; }
function d() { return a.HidPavimentos || null; }
function e() { return a.HidTransformar || null; }
function f(k) { try { if (a.BimShell && BimShell.status) BimShell.status(k); } catch (l) {} }
function g(k, l) { try { if (a.UI && UI.toast) UI.toast(k, l || "info"); } catch (m) {} }
function h(k) { return String(k == null ? "" : k).replace(/[&<>"]/g, function (l) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[l]; }); }
function i(k) { return (k >= 0 ? "+" : "") + String(Math.round(k * 100) / 100).replace(".", ",") + " m"; }
var j = {
VERSAO: 1,
_ativo: function () { var k = a.BimPrevia; if (!k || typeof k.hidro !== "function") return true; try { return !!k.hidro(); } catch (l) { return true; } },
_estado: function () { var k = c(), l = null; try { l = k && k.editarEstado ? k.editarEstado() : null; } catch (m) { l = null; } return l && l.estado ? l.estado : null; },
_selecao: function () { var k = c(); try { return (k && k.selecao ? k.selecao().uids : []) || []; } catch (l) { return []; } },
_niveis: function () { var k = a.BimEdit, l = []; try { l = k && k.niveisAtuais ? k.niveisAtuais() : []; } catch (m) { l = []; } return d() ? d().niveisDe(l) : []; },
_ids: function (k) {
var l = j._selecao(), m = e(); if (!m || !k) return [];
var n = l.map(function (q) { return String(q).replace(/^edit:/, ""); }), o = m.idsInstalacao(k, n), p = [];
b(k.familias).forEach(function (q) { if (q && !q.host && n.indexOf(String(q.id)) >= 0) p.push(String(q.id)); });
return o.concat(p);
},
pode: function () { var k = j._estado(); return !!(k && j._ids(k).length); },
copiar: function (k, l, m) {
var n = d(), o = c(), p = j._estado(); if (!n || !o || !p) return { ok: false };
m = m || j._ids(p);
var q = []; try { q = o.editarOps ? o.editarOps() : []; } catch (w) { q = []; }
var r = n.opsCopiar(p, m, k, { origem: l, avaliarFam: o.familiaAvaliar, ops: q });
if (!r.ok) { f(r.motivo); g(r.motivo, "aviso"); return r; }
if (r.vazio || !r.lote) { var s = r.motivo || "Nada foi copiado."; f(s); g(s, "aviso"); return r; }
var t = false; try { t = !!o.editarLote(r.lote); } catch (w) { t = false; }
if (!t) { f("Copiar para pavimentos: não foi possível gravar."); return { ok: false, erro: "não gravou" }; }
try { var u = a.Bim2D; if (u && u._cache) Object.keys(u._cache).forEach(function (w) { if (u.ehPlanta && u.ehPlanta(w)) u.redesenhar(w, false); }); } catch (w) {}
var v = r.avisos.length ? " Atenção: " + r.avisos.slice(0, 3).join(" ") + (r.avisos.length > 3 ? " (+" + (r.avisos.length - 3) + " avisos)" : "") : "";
f(r.resumo + v + " Um Ctrl+Z desfaz todos os pavimentos.");
if (r.avisos.length) g(r.avisos.slice(0, 2).join(" "), "aviso");
return r;
},
abrir: function () {
var k = d(), l = j._estado();
if (!k || !l) return false;
var m = j._ids(l);
if (!m.length) { var n = "Selecione tubos, conexões, registros ou louças do hidrossanitário para copiar."; f(n); g(n, "aviso"); return false; }
var o = j._niveis();
if (o.length < 2) { var p = "O projeto tem menos de dois pavimentos (níveis): crie os níveis em Gerenciar › Níveis antes de copiar."; f(p); g(p, "aviso"); return false; }
if (!a.UI || !UI.modal) return false;
var q = k.origemInfo ? k.origemInfo(l, m, a.BimEdit && BimEdit.niveisAtuais ? BimEdit.niveisAtuais() : []) : { origem: null, aviso: null };
var r = q.origem || o[0];
if (q.aviso) { f(q.aviso); g(q.aviso, "aviso"); }
function s(v) {
return o.map(function (w, x) {
var y = w.nome === v;
return '<label style="display:block;margin:2px 0;' + (y ? "opacity:.5" : "") + '"><input type="checkbox" data-hpv-dest="' + x + '"' + (y ? " disabled" : "") + "> " + h(w.nome) + ' <span class="muted">(' + i(w.cota) + ")</span>" + (y ? ' <span class="muted">— origem</span>' : "") + "</label>";
}).join("");
}
var t = '<div data-hpv="dlg"><p style="margin:0 0 8px">Copia a seleção (' + m.length + (m.length === 1 ? " item" : " itens") + ': tubos, conexões, registros e louças) para os pavimentos marcados. O ramal copiado liga na prumada que já passa em cada pavimento; o que não ligar vira aviso. A prumada que já passa não é duplicada.</p>' +
'<div style="margin:0 0 6px"><label><b>Pavimento de origem</b> <select data-hpv="origem">' + o.map(function (v, w) { return '<option value="' + w + '"' + (v.nome === r.nome ? " selected" : "") + ">" + h(v.nome) + " (" + i(v.cota) + ")</option>"; }).join("") + "</select></label></div>" +
(q.aviso ? '<p data-hpv="aviso" style="margin:0 0 6px;color:#b45309">' + h(q.aviso) + "</p>" : "") +
'<div style="margin:0 0 6px"><b>Copiar para</b><div data-hpv="lista">' + s(r.nome) + "</div></div>" +
'<p class="muted" style="margin:8px 0 0">A cota de cada cópia = cota do pavimento de destino − cota do de origem (a elevação do nível). Um Ctrl+Z desfaz todos os pavimentos de uma vez.</p></div>';
UI.modal("Copiar para pavimentos", t, [
{ texto: "Copiar", classe: "primary", onClick: function () {
var v = document.querySelector('[data-hpv="origem"]'), w = v ? +v.value : 0, x = [];
Array.prototype.forEach.call(document.querySelectorAll("[data-hpv-dest]"), function (y) { if (y.checked && !y.disabled) x.push(o[+y.getAttribute("data-hpv-dest")]); });
UI.fecharModal();
if (!x.length) { f("Nenhum pavimento marcado: nada foi copiado."); return; }
j.copiar(x, o[w] || r, m);
} },
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); f("Nada foi copiado."); } }
]);
try {
var u = document.querySelector('[data-hpv="origem"]');
if (u) u.onchange = function () { var v = document.querySelector('[data-hpv="lista"]'); if (v) v.innerHTML = s(o[+u.value].nome); };
} catch (v) {}
return true;
},
nivelAtivo: function () {
try {
var k = a.BimInstUI, l = k && k._vistaAtiva ? k._vistaAtiva() : null; if (!l || l.tipo !== "2d") return null;
var m = a.Bim2D, n = m && m.def ? m.def(l.id) : null;
if (!n || n.tipo !== "planta" || n.p6 === "forro" || n.p6base === "forro" || !n.nivel || n.nivel.id == null) return null;
return j._niveis().some(function (o) { return String(o.id) === String(n.nivel.id); }) ? String(n.nivel.id) : null;
} catch (o) { return null; }
},
carimbar: function (k) {
var l = d(); if (!l || !l.carimbar) return 0;
var m = j.nivelAtivo(); if (!m) return 0;
var n = []; try { n = a.BimEdit && BimEdit.niveisAtuais ? BimEdit.niveisAtuais() : []; } catch (o) { n = []; }
return l.carimbar(k, m, j._estado(), n);
},
atribuir: function (k, l) {
var m = d(), n = c(), o = j._estado(); if (!m || !n || !o) return { ok: false };
l = l || j._ids(o);
var p = []; try { p = a.BimEdit && BimEdit.niveisAtuais ? BimEdit.niveisAtuais() : []; } catch (s) { p = []; }
var q = m.opsAtribuir(o, l, k, { niveis: p });
if (!q.ok) { f(q.motivo); g(q.motivo, "aviso"); return q; }
if (q.vazio || !q.lote) { f(q.motivo); g(q.motivo, "aviso"); return q; }
var r = false; try { r = !!n.editarLote(q.lote); } catch (s) { r = false; }
if (!r) { f("Atribuir pavimento: não foi possível gravar."); return { ok: false, erro: "não gravou" }; }
f(q.resumo + " Um Ctrl+Z desfaz.");
return q;
},
abrirAtribuir: function () {
var k = d(), l = j._estado(); if (!k || !l) return false;
var m = j._ids(l);
if (!m.length) { var n = "Selecione tubos, conexões, peças ou louças do hidrossanitário para atribuir a um pavimento."; f(n); g(n, "aviso"); return false; }
var o = j._niveis();
if (!o.length) { var p = "O projeto não tem pavimentos (níveis): crie os níveis em Gerenciar › Níveis antes de atribuir."; f(p); g(p, "aviso"); return false; }
if (!a.UI || !UI.modal) return false;
var q = k.origemInfo ? k.origemInfo(l, m, a.BimEdit && BimEdit.niveisAtuais ? BimEdit.niveisAtuais() : []) : { origem: null, aviso: null };
var r = q.origem || o[0], s = j.nivelAtivo(), t = o.filter(function (w) { return String(w.id) === String(s); })[0] || r;
if (q.aviso) { f(q.aviso); g(q.aviso, "aviso"); }
var u = k.contarAtribuivel ? k.contarAtribuivel(l, m) : { gravaveis: m.length, registros: 0 };
var v = '<div data-hpv="dlgatr"><p style="margin:0 0 8px">Marca a seleção (' + u.gravaveis + (u.gravaveis === 1 ? " item" : " itens") + (u.registros ? "; " + u.registros + (u.registros === 1 ? " registro não tem" : " registros não têm") + " pavimento próprio e acompanha" + (u.registros === 1 ? "" : "m") + " os tubos" : "") + ') como parte do pavimento escolhido. <b>Nada muda de lugar</b>: só o pavimento a que cada peça pertence é gravado (a cópia para outro pavimento usa essa marca como origem). Um Ctrl+Z desfaz.</p>' +
(q.aviso ? '<p data-hpv="aviso" style="margin:0 0 6px;color:#b45309">' + h(q.aviso) + "</p>" : "") +
'<label><b>Pavimento</b> <select data-hpv="pav">' + o.map(function (w) { return '<option value="' + h(w.id) + '"' + (String(w.id) === String(t.id) ? " selected" : "") + ">" + h(w.nome) + " (" + i(w.cota) + ")</option>"; }).join("") + "</select></label></div>";
UI.modal("Atribuir pavimento", v, [
{ texto: "Atribuir", classe: "primary", onClick: function () {
var w = document.querySelector('[data-hpv="pav"]'), x = w ? (o.filter(function (y) { return String(y.id) === String(w.value); })[0] || null) : null;
UI.fecharModal(); if (!x) return; j.atribuir(x, m);
} },
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); f("Nada foi atribuído."); } }
]);
return true;
},
itensMenu: function (k) {
k = k || {}; if (!j._ativo() || !k.uid) return [];
var l = j._selecao(); if (l.indexOf(k.uid) < 0) return [];
if (!j.pode()) return [];
return [{ id: "hid-copiar-pavimentos", rotulo: "Copiar para pavimentos…", fn: function () { j.abrir(); } }];
}
};
a.HidPavimentosUI = j;
if (typeof module !== "undefined" && module.exports) module.exports = j;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
