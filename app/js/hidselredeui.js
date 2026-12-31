/*RA:ddeec240141989629fe4be7923eb2747:5a131eda0ecad41f9cd4c9b2353af76f*/
(function (a) {
"use strict";
function b(m) { return Array.isArray(m) ? m : []; }
function c() { return a.BIM || null; }
function d() { return a.HidSelRede || null; }
function e() { return a.BimSelInst || null; }
function f(m) { try { if (a.BimShell && BimShell.status) BimShell.status(m); } catch (n) {} }
function g(m, n) { try { if (a.UI && UI.toast) UI.toast(m, n || "info"); } catch (o) {} }
function h(m) { return String(m == null ? "" : m).replace(/[&<>"]/g, function (n) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[n]; }); }
function i(m, n, o) { return m + " " + (m === 1 ? n : o); }
var j = [["DV", "ctx-ed-dividir"], ["UN", "ctx-ed-unir"], ["ET", "ctx-ed-estender"], ["DS", "ctx-ed-desvio"], ["AT", "ctx-ed-alinhar"], ["TS", "ctx-ed-inspecao"], ["UB", "ctx-ed-unirconexao"], ["AJ", "ctx-ajustar-caixa"]];
var k = { ramificacao: "tê/junção", peca: "caixa ou ralo", aparelho: "aparelho", acessorio: "registro ou acessório", ponta: "ponta solta" };
var l = {
VERSAO: 2, _tab: null, ATALHOS_EDITAR: j,
_ativo: function () { var m = a.BimPrevia; if (!m || typeof m.hidro !== "function") return true; try { return !!m.hidro(); } catch (n) { return true; } },
_ctx: function () {
var m = c(), n = null; try { n = m && m.editarEstado ? m.editarEstado() : null; } catch (o) { n = null; }
return n && n.estado && d() ? { b: m, estado: n.estado, aval: m.familiaAvaliar, n: n.ops } : null;
},
_rede: function (m) { return d().redeGuardada ? d().redeGuardada(m.estado, m.aval, m.n) : null; },
_focoNaVista: function () {
var m = a.document; if (!m) return true;
var n = m.activeElement; if (!n || n === m.body || n === m.documentElement) return true;
if (String(n.tagName || "").toLowerCase() === "canvas") return true;
try { if (n.closest && n.closest("canvas")) return true; } catch (o) {}
return false;
},
_selecao: function () { var m = c(); try { return (m && m.selecao ? m.selecao().uids : []) || []; } catch (n) { return []; } },
_tubo: function (m, n) {
var o = d(), p = n ? [n] : l._selecao().slice().reverse();
for (var q = 0; q < p.length; q++) { var r = o.tuboDoElemento(m.estado, m.aval, p[q]); if (r) return r; }
return null;
},
_precisa: function () { var m = "Selecione um tubo (ou uma conexão, caixa ou registro) do hidrossanitário primeiro."; f(m); g(m, "aviso"); return false; },
_selecionar: function (m, n, o, p, q) {
var r = [];
try { r = m.b.selecionar(n, "trocar") || []; } catch (t) { r = []; }
var s = l._selecao();
l._tab = { nivel: o, origem: p, uids: s.slice() };
if (q) { l._tab.frente = q.frente; l._tab.hist = q.hist; }
return r;
},
selecionarTrecho: function (m) {
var n = l._ctx(); if (!n) return false;
var o = l._tubo(n, m); if (!o) return l._precisa();
var p = d().trechoDe(n.estado, n.aval, o); if (!p) return l._precisa();
l._selecionar(n, p.uids, "trecho", o);
var q = {}; p.paradas.forEach(function (r) { q[k[r.tipo] || r.tipo] = 1; });
f(d().textoNivel("trecho", p) + (Object.keys(q).length ? " (vai até: " + Object.keys(q).join(", ") + ")" : "") + ". Tab amplia até o sistema; Esc limpa.");
return true;
},
selecionarSistema: function (m) {
var n = l._ctx(); if (!n) return false;
var o = l._tubo(n, m); if (!o) return l._precisa();
var p = d().sistemaDe(n.estado, n.aval, o); if (!p) return l._precisa();
l._selecionar(n, p.uids, "sistema", o);
f(d().textoNivel("sistema", p) + (p.acessorios.length || p.pecas.length ? " (+" + i(p.acessorios.length, "acessório", "acessórios") + ", " + i(p.pecas.length, "peça", "peças") + ")" : "") + ". Isolar sistema e Trocar sistema valem para ele.");
return true;
},
selecionarDn: function (m, n) {
var o = l._ctx(); if (!o) return false;
var p = l._tubo(o, m); if (!p) return l._precisa();
var q = null; if (n === "vista" && e() && e().visiveis) { try { q = e().visiveis("3d"); } catch (s) { q = null; } }
var r = d().porDn(o.estado, o.aval, p, { escopo: q ? "vista" : "projeto", visiveis: q });
if (!r || !r.n) { f("Nenhum tubo do mesmo sistema e DN para selecionar."); return false; }
l._selecionar(o, r.uids, "dn", p);
f(r.nomeSistema + " DN " + r.dn + ": " + i(r.n, "tubo", "tubos") + ", " + String(Math.round(r.metros * 100) / 100).replace(".", ",") + " m (" + (r.escopo === "vista" ? "nesta vista" : "no projeto") + ").");
return true;
},
isolarSistema: function (m, n) {
var o = l._ctx(), p = e(); if (!o) return false;
var q = l._tubo(o, m); if (!q) return l._precisa();
var r = d().sistemaDe(o.estado, o.aval, q); if (!r || !p || !p.isolar) { f("Isolar precisa do visualizador carregado."); return false; }
l._selecionar(o, r.uids, "sistema", q);
if (!(n && n.semContexto) && p.isolarComContexto && d().planoContexto) {
var s = d().planoContexto(o.estado, o.aval, q, p.itens(null), { sistema: r });
if (s) {
var t = p.isolarComContexto(s.normais, { meiotom: s.meiotom, ocultar: s.ocultos });
f("Sistema " + r.codigo + " isolado: " + i(r.n, "tubo", "tubos") + (s.ligados.length ? " e " + i(s.ligados.length, "aparelho ligado", "aparelhos ligados") : "") + "; a arquitetura fica de fundo em meio-tom (temporário). Mostrar todos (Modificar › Visibilidade) traz o resto de volta.");
return t > 0;
}
}
var u = p.isolar(r.uids);
f("Sistema " + r.codigo + " isolado: " + i(r.n, "tubo", "tubos") + " (temporário). Mostrar todos (Modificar › Visibilidade) traz o resto de volta.");
return u > 0;
},
_tubosSel: function (m) {
var n = b(m.estado.instalacoes && m.estado.instalacoes.trechos), o = {}; n.forEach(function (p) { o["edit:" + p.id] = p; });
return l._selecao().filter(function (p) { return o[p]; }).map(function (p) { return o[p]; });
},
destinos: function () {
var m = l._ctx(); if (!m) return [];
var n = l._tubosSel(m), o = d(), p = null;
n.forEach(function (q) { var r = o.destinosPara(q.sistema); p = p == null ? r : p.filter(function (s) { return r.indexOf(s) >= 0; }); });
return p || [];
},
previaTroca: function (m, n) {
var o = l._ctx(); if (!o) return { ok: false, erro: "Sem projeto aberto." };
return d().trocarSistema(o.estado, o.aval, l._tubosSel(o).map(function (p) { return p.id; }), m, n || {});
},
aplicarTroca: function (m, n) {
var o = l._ctx(); if (!o) return { ok: false };
var p = l.previaTroca(m, n); if (!p.ok) { f("Trocar sistema: " + p.erro); return p; }
var q = false; try { q = !!o.b.editarLote(p.lote); } catch (r) { q = false; }
if (!q) { f("Trocar sistema: não foi possível gravar."); return { ok: false, erro: "não gravou" }; }
f(i(p.n, "tubo agora é", "tubos agora são") + " " + p.nomeDestino + " (um Ctrl+Z desfaz de uma vez)." + (p.declividade.n ? " Atenção: " + i(p.declividade.n, "tubo está", "tubos estão") + " abaixo da declividade mínima." : "") + (p.parcial && !p.redeInteira ? " O resto da rede continua como estava." : ""));
return p;
},
trocarSistema: function () {
var m = l._ctx(); if (!m) return false;
var n = l._tubosSel(m);
if (!n.length) { var o = "Selecione os tubos para trocar de sistema."; f(o); g(o, "aviso"); return false; }
var p = l.destinos();
if (!p.length) { var q = "Esta seleção não tem um sistema para onde trocar (água fria ↔ água quente; esgoto ↔ pluvial ↔ ventilação)."; f(q); g(q, "aviso"); return false; }
var r = function (s) { return a.BimInst && BimInst.SISTEMAS[s] ? BimInst.SISTEMAS[s].nome : s; };
if (p.length === 1) return l._confirmar(p[0]);
if (!a.UI || !UI.modal) return l._confirmar(p[0]);
UI.modal("Trocar sistema", '<div data-hsr="escolha"><p style="margin:0">Trocar ' + i(n.length, "tubo", "tubos") + " para qual sistema?</p></div>",
p.map(function (s) { return { texto: r(s), classe: "primary", onClick: function () { UI.fecharModal(); l._confirmar(s); } }; }).concat([{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } }]));
return true;
},
_confirmar: function (m) {
var n = l.previaTroca(m); if (!n.ok) { f("Trocar sistema: " + n.erro); g(n.erro, "aviso"); return false; }
if (!a.UI || !UI.modal) { l.aplicarTroca(m); return true; }
var o = '<div data-hsr="previa"><p style="margin:0 0 8px"><b>' + i(n.n, "tubo vira", "tubos viram") + " " + h(n.nomeDestino) + ".</b></p>" +
(n.avisos.length ? '<ul style="margin:0 0 8px;padding-left:18px">' + n.avisos.map(function (q) { return "<li>" + h(q) + "</li>"; }).join("") + "</ul>" : "") +
'<p class="muted" style="margin:0">Só o sistema (e o material, quando o novo não serve) muda: a geometria fica. Um Ctrl+Z desfaz.</p></div>';
var p = [{ texto: "Trocar", classe: "primary", onClick: function () { UI.fecharModal(); l.aplicarTroca(m); } }];
if (n.parcial && !n.redeInteira) p.push({ texto: "Trocar a rede inteira (+" + i(n.parcial.n, "tubo", "tubos") + ")", onClick: function () { UI.fecharModal(); l.aplicarTroca(m, { redeInteira: true }); } });
p.push({ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); f("Nada foi trocado."); } });
UI.modal("Trocar sistema para " + n.nomeDestino, o, p);
return true;
},
itensMenu: function (m) {
m = m || {}; if (!m.uid || !l._ativo()) return [];
var n = l._ctx(); if (!n) return [];
var o = d().tuboDoElemento(n.estado, n.aval, m.uid); if (!o) return [];
var p = m.uid, q = ("edit:" + o) === String(p);
var r = [];
if (q) r.push({ id: "hid-sel-trecho", rotulo: "Selecionar trecho", fn: function () { l.selecionarTrecho(p); } });
r.push({ id: "hid-sel-sistema", rotulo: "Selecionar sistema", fn: function () { l.selecionarSistema(p); } });
if (q) {
r.push({ id: "hid-isolar-sistema", rotulo: "Isolar sistema", fn: function () { l.isolarSistema(p); } });
r.push({ id: "hid-trocar-sistema", rotulo: "Trocar sistema…", fn: function () { if (l._selecao().indexOf(p) < 0) { try { n.b.selecionar([p], "trocar"); } catch (s) {} } l.trocarSistema(); } });
}
return r;
},
ferramentas: function () {
var m = c(), n = a.BimInstUI, o = null;
try { o = m && m._volEstado ? m._volEstado() : null; } catch (r) { o = null; }
var p = null; try { p = a.BimPlantaModelar && BimPlantaModelar.ferramenta ? BimPlantaModelar.ferramenta() : null; } catch (r) { p = null; }
var q = false; try { q = !!(a.BimInstArr && BimInstArr.arrastando && BimInstArr.arrastando()); } catch (r) { q = false; }
return { armada: !!(o && o.on && o.sub) || !!(n && n.armada && n.armada()), ligacao: !!(n && n._ligacao), linhaRef: !!(n && n._ref), arrasto: q, tracando: !!p || !!(o && o.traco) };
},
passoTab: function () {
var m = l._ctx(); if (!m) return null;
return d().tabPasso(m.estado, m.aval, l._selecao(), l._tab, l._redeSe(m));
},
_redeSe: function (m) {
var n = l._selecao(); if (!n.length) return null;
return l._rede(m);
},
aplicarTab: function (m) {
var n = l._ctx(); if (!n) return null;
var o = d().tabPasso(n.estado, n.aval, l._selecao(), l._tab, l._redeSe(n), !!m); if (!o) return null;
if (o.igual) { f(o.texto); return o; }
l._selecionar(n, o.uids, o.nivel, o.origem, { frente: o.frente, hist: o.hist });
if (o.nivel === "passo" || m) { f(o.texto); return o; }
f(o.texto + (o.nivel === "sistema" ? ". Tab de novo volta ao tubo." : (o.nivel === "trecho" ? ". Tab de novo amplia até o sistema." : ".")));
return o;
},
_tecla: function (m) {
if (m.key !== "Tab" || m.defaultPrevented || m.ctrlKey || m.metaKey || m.altKey) return;
if (m.shiftKey && !(l._tab && l._tab.hist && l._tab.hist.length)) return;
var n = m.target || {}, o = n.tagName ? String(n.tagName).toLowerCase() : "";
if (o === "input" || o === "textarea" || o === "select" || n.isContentEditable) return;
try { if (a.document && a.document.getElementById("modal-bg")) return; } catch (t) {}
if (!l._focoNaVista()) return;
if (!l._ativo()) return;
var p = l._selecao(); if (!p.length || p.length > 1 && !(l._tab && l._tab.uids && d().mesmoConjunto(p, l._tab.uids))) return;
var q = l.ferramentas(), r = { armada: q.armada, ligacao: q.ligacao, linhaRef: q.linhaRef, arrasto: q.arrasto, tracando: q.tracando };
if (!d().podeTab(r)) return;
var s = null; try { s = l.aplicarTab(m.shiftKey); } catch (t) { s = null; }
if (s) { m.preventDefault(); m.stopPropagation(); }
},
_atalhos: function () {
try {
var m = a.BimPrecisao; if (!m) return false;
m.ATALHOS_CMD = m.ATALHOS_CMD || {};
if (!m.ATALHOS_CMD.ST) m.ATALHOS_CMD.ST = "ctx-sel-trecho";
if (!m.ATALHOS_CMD.SS) m.ATALHOS_CMD.SS = "ctx-sel-sistema";
var n = {}; try { var o = a.BimInstTipos; n = o && o.atalhos ? o.atalhos() || {} : {}; } catch (p) { n = {}; }
j.forEach(function (p) { if (!m.ATALHOS_CMD[p[0]] && !(m.ATALHOS && m.ATALHOS[p[0]]) && !n[p[0]]) m.ATALHOS_CMD[p[0]] = p[1]; });
return true;
} catch (p) { return false; }
},
_instalar: function () {
if (l._instalado || !a.document || !a.document.addEventListener) return;
l._instalado = true;
a.document.addEventListener("keydown", function (m) { try { l._tecla(m); } catch (n) {} });
}
};
l._atalhos();
if (a.document && a.addEventListener) {
if (a.document.readyState === "complete") l._instalar(); else a.addEventListener("load", function () { l._instalar(); l._atalhos(); });
}
a.HidSelRedeUI = l;
if (typeof module !== "undefined" && module.exports) module.exports = l;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
