/*RA:c81c0dd3d99ebdfac9c5a54cd1d1e6d4:6234982744f648f5f3607a52bd6386f9*/
(function (a) {
"use strict";
function b(l) { return Array.isArray(l) ? l : []; }
function c() { return a.BIM || null; }
function d() { return a.HidEtiquetas || null; }
function e() { return a.HidPrumadas || null; }
function f(l) { try { if (a.BimShell && BimShell.status) BimShell.status(l); } catch (m) {} }
function g(l, m) { try { if (a.UI && UI.toast) UI.toast(l, m || "info"); } catch (n) {} }
function h(l) { return String(l == null ? "" : l).replace(/[&<>"]/g, function (m) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m]; }); }
function i(l, m, n) { return l + " " + (l === 1 ? m : n); }
function j(l, m) { var n = Number(String(l == null ? "" : l).replace(",", ".")); return isFinite(n) ? n : m; }
var k = {
VERSAO: 1,
_filtros: { sistemas: null, dnMin: 0, compMin: 0.6, material: false, prumadas: false },
_ativo: function () { var l = a.BimPrevia; if (!l || typeof l.hidro !== "function") return true; try { return !!l.hidro(); } catch (m) { return true; } },
_estado: function () { var l = c(), m = null; try { m = l && l.editarEstado ? l.editarEstado() : null; } catch (n) { m = null; } return m && m.estado ? m.estado : null; },
_planta: function () {
var l = a.BimAnot, m = l && l.P5UI, n = null;
try { n = m && m._plantaAtiva ? m._plantaAtiva(true) : null; } catch (o) { n = null; }
return n;
},
_vista: function (l) {
var m = a.Bim2D, n = 50, o = l.nivel.y + l.altura + 3;
try { n = m.estilo(l.id).escala || 50; } catch (p) { n = 50; }
try { if (m.instTopo) o = m.instTopo(l); } catch (p) { o = l.nivel.y + l.altura + 3; }
return { id: l.id, k: n / 1000, yFundo: l.nivel.y - Math.max(l.abaixo || 0.8, 0.8), yCorte: l.nivel.y + l.altura, yTopo: o, piso: l.nivel.y };
},
_precisaPlanta: function () { var l = "Abra uma planta (Vista › Planta baixa) com a rede hidrossanitária: a etiqueta é da vista."; f(l); g(l, "aviso"); return false; },
_obstaculos: function (l, m, n) {
var o = [], p = a.BimAnot, q = p && p.P5, r = p && p.P5UI, s = d();
try {
var t = r && r._res ? r._res() : { res: null, deps: {} }, u = {};
q.pecasNaPlanta(l, m, t.deps).forEach(function (v) { u[v.id] = v; });
b(l.identificadores).forEach(function (v) {
if (!v || v.vista !== m.id || s.ehParamInst(v.param) || !u[v.alvo]) return;
var w = q.textoDe(t.res, v.alvo, v.param), x = q.posicao(u[v.alvo], n.k, w);
o.push(s.caixaDe(x.x + (+v.dx || 0), x.y + (+v.dy || 0), x.ancora, w, n.k));
});
} catch (v) { }
return o;
},
etiquetar: function (l, m) {
var n = d(), o = c(); if (!n || !o) return { ok: false };
var p = k._estado(), q = k._planta(); if (!p || !q) { k._precisaPlanta(); return { ok: false }; }
var r = k._vista(q), s = m || k._filtros;
var t = a.BimModeloVista, u = null; try { u = t && t.raizAnotacao ? t.raizAnotacao(q.id) : null; } catch (z) { u = null; }
var v = n.etiquetar(p, r, l, { sistemas: s.sistemas, dnMin: s.dnMin, compMin: s.compMin, material: s.material, prumadas: s.prumadas, raiz: u, obstaculos: k._obstaculos(p, q, r) });
if (!v.ok) { f(v.motivo); g(v.motivo, "aviso"); return v; }
var w = { op: "lote", id: "etq" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), origem: "etiquetar-vista", pedido: ({ todos: "Etiquetar todos os tubos", faltam: "Etiquetar os tubos sem etiqueta", arrumar: "Arrumar as etiquetas dos tubos" })[l] + " (" + v.n + ")", ops: v.ops };
var x = false; try { x = !!o.editarLote(w); } catch (z) { x = false; }
if (!x) { f("Etiquetar a vista: não foi possível gravar."); return { ok: false, erro: "não gravou" }; }
try { if (a.Bim2D && Bim2D._cache && Bim2D._cache[q.id]) Bim2D.redesenhar(q.id, false); } catch (z) {}
var y = l === "arrumar" ? i(v.movidas, "etiqueta reposicionada", "etiquetas reposicionadas") + " de " + v.n
: i(v.novas, "etiqueta nova", "etiquetas novas") + " (" + v.n + " no total" + (v.movidas ? ", " + v.movidas + " em lugar livre" : "") + ")";
f("Etiquetar a vista: " + y + (v.sobrepostas ? ". Atenção: " + i(v.sobrepostas, "etiqueta não achou lugar livre", "etiquetas não acharam lugar livre") : "") + ". Um Ctrl+Z desfaz.");
v.vista = q.id;
return v;
},
dialogo: function (l) {
var m = d(), n = k._estado(), o = k._planta(); if (!m || !n || !o) return k._precisaPlanta();
if (!a.UI || !UI.modal) return !!k.etiquetar(l).ok;
var p = k._vista(o), q = m.alvosDaVista(n, p, { compMin: 0 }), r = [];
q.tubos.forEach(function (w) { if (r.indexOf(w.sistema) < 0) r.push(w.sistema); });
if (!q.tubos.length && !q.prumadas.length) { var s = "Esta planta não tem tubo da rede hidrossanitária na faixa de altura dela."; f(s); g(s, "aviso"); return false; }
var t = k._filtros, u = function (w) { return a.BimInst && BimInst.SISTEMAS[w] ? BimInst.SISTEMAS[w].nome : w; };
var v = '<div data-hetq="dlg"><p style="margin:0 0 8px">' + (l === "faltam" ? "Etiqueta só os tubos desta planta que ainda não têm etiqueta; as que existem ficam onde estão." : "Etiqueta todos os tubos desta planta; as que já existem são refeitas e arrumadas.") + "</p>" +
'<div style="margin:0 0 6px"><b>Sistemas</b><br>' + r.map(function (w) { return '<label style="margin-right:10px"><input type="checkbox" data-hetq-sis="' + h(w) + '" ' + (!t.sistemas || t.sistemas.indexOf(w) >= 0 ? "checked" : "") + "> " + h(u(w)) + "</label>"; }).join("") + "</div>" +
'<div style="margin:0 0 6px"><label>DN mínimo (mm) <input type="number" min="0" step="5" value="' + h(t.dnMin) + '" data-hetq="dn" style="width:70px"></label> ' +
'<label style="margin-left:12px">Comprimento mínimo (m) <input type="text" value="' + h(String(t.compMin).replace(".", ",")) + '" data-hetq="comp" style="width:60px"></label></div>' +
'<div><label><input type="checkbox" data-hetq="mat" ' + (t.material ? "checked" : "") + '> Mostrar o material</label> ' +
'<label style="margin-left:12px"><input type="checkbox" data-hetq="prum" ' + (t.prumadas ? "checked" : "") + '> Etiquetar também as prumadas</label></div>' +
'<p class="muted" style="margin:8px 0 0">O texto é o do padrão de apresentação (sistema e DN; esgoto e pluvial com a inclinação). As etiquetas se arrastam e se apagam como as de porta; o rótulo automático do tubo some enquanto ele tem etiqueta. Um Ctrl+Z desfaz.</p></div>';
UI.modal(l === "faltam" ? "Etiquetar os tubos sem etiqueta" : "Etiquetar todos os tubos", v, [
{ texto: "Etiquetar", classe: "primary", onClick: function () {
var w = function (y) { return document.querySelector('[data-hetq="' + y + '"]'); }, x = [];
Array.prototype.forEach.call(document.querySelectorAll("[data-hetq-sis]"), function (y) { if (y.checked) x.push(y.getAttribute("data-hetq-sis")); });
k._filtros = { sistemas: x.length === r.length ? null : x, dnMin: Math.max(0, j(w("dn") && w("dn").value, 0)), compMin: Math.max(0, j(w("comp") && w("comp").value, 0.6)), material: !!(w("mat") && w("mat").checked), prumadas: !!(w("prum") && w("prum").checked) };
UI.fecharModal();
k.etiquetar(l, k._filtros);
} },
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); f("Nada foi etiquetado."); } }
]);
return true;
},
alternarVista: function (l) {
var m = k._planta(); if (!m || !a.Bim2D || !Bim2D._mudar) return k._precisaPlanta();
var n = l === "cf" ? "cotaFundo" : "setaEscoamento", o = l === "cf" ? Bim2D._cotaFundoLigada(m) : Bim2D._setaLigada(m);
Bim2D._mudar(m.id, n, !o);
f((l === "cf" ? "Cota de fundo (CF) do esgoto" : "Seta de escoamento") + (!o ? " ligada" : " desligada") + " na " + m.nome + ".");
return true;
},
_tuboDe: function (l) { return String(l == null ? "" : l).replace(/^edit:/, ""); },
prumadaDe: function (l) {
var m = k._estado(), n = e(); if (!m || !n) return null;
return n.nomear(m, null, {}).de(k._tuboDe(l));
},
gravarNome: function (l, m) {
var n = k._estado(), o = e(), p = c(); if (!n || !o || !p) return { ok: false };
var q = o.opNome(n, null, k._tuboDe(l), m);
if (!q.ok) { f(q.motivo); g(q.motivo, "aviso"); return q; }
var r = { op: "lote", id: "prm" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), origem: "nome-prumada", pedido: "Nome da prumada " + q.prumada.codigo + (q.nome ? " → " + q.nome : ""), ops: q.ops };
var s = false; try { s = q.ops.length === 1 && p.instOp ? !!p.instOp(q.ops[0]) : !!p.editarLote(r); } catch (u) { s = false; }
if (!s) { f("Nome da prumada: não foi possível gravar."); return { ok: false }; }
try { var t = a.Bim2D; if (t && t._cache) Object.keys(t._cache).forEach(function (u) { if (t.ehPlanta && t.ehPlanta(u)) t.redesenhar(u, false); }); } catch (u) {}
f("Prumada " + q.prumada.codigo + " agora é \"" + q.nome + "\" na planta, no isométrico e nas pranchas. Um Ctrl+Z desfaz.");
return q;
},
nomePrumada: function (l) {
var m = [], n = c(); try { m = (n && n.selecao ? n.selecao().uids : []) || []; } catch (s) { m = []; }
var o = l || m.filter(function (s) { return k.prumadaDe(s); })[0], p = o ? k.prumadaDe(o) : null;
if (!p) { var q = "Selecione uma prumada (tubo vertical com pelo menos 1 m) para dar nome."; f(q); g(q, "aviso"); return false; }
if (!a.UI || !UI.modal) return false;
var r = '<div><p style="margin:0 0 8px">' + h(e().NOME_PREFIXO[p.prefixo] || "Prumada") + ' <b>' + h(p.codigo) + "</b> — " + i(p.ids.length, "trecho", "trechos") + ", " + String(Math.round(p.L * 100) / 100).replace(".", ",") + " m, DN " + h(p.dn) + '.</p>' +
'<label>Nome da prumada <input type="text" maxlength="60" value="' + h(p.auto ? "" : p.nome) + '" placeholder="' + h(p.codigo) + '" data-hetq="nome" style="width:220px"></label>' +
'<p class="muted" style="margin:8px 0 0">Vale na planta, no isométrico, no esquema vertical e nas pranchas. Vazio volta ao nome automático (' + h(p.codigo) + "). A rede (sistema) não muda de nome.</p></div>";
UI.modal("Nome da prumada", r, [
{ texto: "Gravar", classe: "primary", onClick: function () { var s = document.querySelector('[data-hetq="nome"]'); UI.fecharModal(); k.gravarNome(o, s ? s.value : ""); } },
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } }
]);
return true;
},
itensMenu: function (l) {
l = l || {}; if (!l.uid || !k._ativo() || !e()) return [];
var m = null; try { m = k.prumadaDe(l.uid); } catch (o) { m = null; }
if (!m) return [];
var n = l.uid;
return [{ id: "hid-nome-prumada", rotulo: "Nome da prumada… (" + m.nome + ")", fn: function () { k.nomePrumada(n); } }];
},
registrar: function (l, m) {
var n = a.BimRibbon; if (!n || !l || !n.acrescentar) return false;
n.acrescentar("instalacoes", "Instalações", "Anotar", [
{ id: "hid-etq-todos", rotulo: "Etiquetar\ntodos os tubos", icone: "nota", grande: true, dica: "Etiqueta TODOS os tubos da planta aberta (sistema + DN; esgoto e pluvial com a inclinação), cada uma num lugar livre, sem cair em cima de outra etiqueta ou texto. Filtros: sistema, DN mínimo, comprimento mínimo. As etiquetas se arrastam e se apagam como as de porta; o rótulo automático do tubo some enquanto ele tem etiqueta. Um Ctrl+Z desfaz tudo." },
{ id: "hid-etq-faltam", rotulo: "Só os sem\netiqueta", icone: "lista", grande: true, dica: "Etiqueta só os tubos da planta que ainda não têm etiqueta. As que já existem (e as que você arrastou) ficam onde estão." },
{ id: "hid-etq-arrumar", rotulo: "Arrumar as\netiquetas", icone: "grade", grande: true, dica: "Reposiciona as etiquetas de tubo da planta para não se sobreporem: testa o tubo todo, dos dois lados, e foge de outras etiquetas e textos. Não troca o conteúdo." },
{ id: "hid-etq-seta", rotulo: "Seta de\nescoamento", icone: "seta", grande: true, dica: "Liga/desliga a seta de escoamento (esgoto e pluvial, a favor do escoamento) na planta aberta — a mesma das pranchas. Também em Propriedades da vista." },
{ id: "hid-etq-cf", rotulo: "Cota de\nfundo (CF)", icone: "regua", grande: true, dica: "Liga/desliga a cota de fundo do tubo (CF -0,45, relativa ao piso do nível) nas pontas do esgoto e do pluvial deitados da planta aberta. Também em Propriedades da vista." }
]);
l["hid-etq-todos"] = function () { return k.dialogo("todos"); };
l["hid-etq-faltam"] = function () { return k.dialogo("faltam"); };
l["hid-etq-arrumar"] = function () { return !!k.etiquetar("arrumar").ok || true; };
l["hid-etq-seta"] = function () { return k.alternarVista("seta"); };
l["hid-etq-cf"] = function () { return k.alternarVista("cf"); };
l["ctx-nome-prumada"] = function () { return k.nomePrumada() || true; };
return true;
},
_registrarTarde: function () {
try {
var l = a.BimRibbon, m = a.BimCmd; if (!l || !m || !l.aba || !l.aba("instalacoes") || (l.comando && l.comando("hid-etq-todos"))) return false;
var n = {}; k.registrar(n, a.Gestao); m.registrar(n);
var o = a.BimShell; if (o && o.pintarFita && o._raiz) o.pintarFita();
return true;
} catch (p) { return false; }
}
};
try {
if (a.BimAnot && BimAnot.parte) BimAnot.parte({ nome: "hid-etiquetas", ativo: function () { return false; }, fita: function (l, m) { return k.registrar(l, m); } });
} catch (l) {}
a.HidEtiquetasUI = k;
if (a.document && a.setTimeout) a.setTimeout(function () { k._registrarTarde(); }, 0);
if (typeof module !== "undefined" && module.exports) module.exports = k;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
