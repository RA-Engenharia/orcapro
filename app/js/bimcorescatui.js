/*RA:06a43eec10ce7aad9b05c7dc68c6fade:f997a34c34dcf9b658e751567bd2d486*/
(function (a) {
"use strict";
function b() { return a.BimCoresCat || null; }
function c() { return a.BIM || null; }
function d(m, n) { try { if (a.UI && a.UI.toast) a.UI.toast(m, n || "info"); } catch (o) {} }
function e(m) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(m); } catch (n) {} }
function f(m) { return String(m == null ? "" : m).replace(/[&<>"]/g, function (n) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[n]; }); }
function g() { try { return String((a.Gestao && a.Gestao._bimSel) || "geral"); } catch (m) { return "geral"; } }
function h() { var m = b(); if (m) m.configurar({ obra: g() }); return m; }
function i(m, n) { try { var o = a.localStorage.getItem(m); return o == null ? n : o; } catch (p) { return n; } }
function j(m, n) { try { a.localStorage.setItem(m, n); } catch (o) {} }
var k = "orcapro:bim:cores-cat:legenda-recolhida";
var l = {
_G: null,
_cont2d: {},
_sem2d: {},
_agendado: null,
ativa: function () {
try { var m = this._G && this._G._bimVxEst ? this._G._bimVxEst() : null; return (m && m.ativa) || "3d"; } catch (n) { return "3d"; }
},
tipoDe: function (m) {
if (!m || m === "3d") return "3d";
var n = a.Bim2D;
if (n && n.ehVista2d && n.ehVista2d(m)) return "2d";
var o = null; try { o = this._G && this._G._bimVxAchar ? this._G._bimVxAchar(m) : null; } catch (p) { o = null; }
if (o && (o.tipo === "folha" || o.tipo === "2d" || o.tipo === "delim")) return "outra";
return "3d";
},
chave: function (m) {
m = m || this.ativa();
var n = this.tipoDe(m);
return n === "2d" || n === "3d" ? m : null;
},
ligada: function (m) { var n = h(), o = this.chave(m); return !!(n && o && n.ligadoEm(o)); },
alternar: function (m) {
var n = h(); if (!n) { d("O motor das cores por categoria não carregou.", "erro"); return false; }
m = m || this.ativa();
var o = this.chave(m), p = this.tipoDe(m);
if (!o) { d("Cores por categoria valem na {3D}, nas plantas, cortes e elevações — esta vista não tem.", "aviso"); return false; }
if (!this.temModelo()) { d("Abra um modelo primeiro: as cores são por categoria das peças do modelo.", "aviso"); return false; }
var q = !n.ligadoEm(o);
n.ligar(o, q);
this.aplicar(o);
this.sincronizar();
try { if (a.BimShell && a.BimShell.repintarVista) a.BimShell.repintarVista(); } catch (r) {}
if (q && p === "2d" && this._sem2d[o]) d(this._sem2d[o], "aviso");
e(q ? "Cores por categoria ligadas nesta vista — a legenda mostra o que há; desligar volta ao visual de antes." : "Cores por categoria desligadas nesta vista: o visual de antes voltou.");
return q;
},
temModelo: function () {
var m = c(); try { return !!(m && m.elementos && m.elementos.length); } catch (n) { return false; }
},
aplicar: function (m) {
var n = h(), o = c(); if (!n || !m) return;
if (m === "3d") {
if (o && o.coresCategoria) { o.coresCategoria(n.ligadoEm("3d")); if (o.coresCategoriaOcultas) o.coresCategoriaOcultas(n.ocultasEm("3d")); }
} else if (this.tipoDe(m) === "3d") {
if (o && o.coresCategoriaVista) o.coresCategoriaVista(m, n.ligadoEm(m), n.ocultasEm(m));
} else if (a.Bim2D && a.Bim2D._cache && a.Bim2D._cache[m]) {
a.Bim2D.redesenhar(m, false);
}
},
reaplicar3d: function () {
var m = h(), n = c(); if (!m || !n || !n.coresCategoria) return;
var o = m.ligadoEm("3d"), p = !!(n.coresCategoriaOn && n.coresCategoriaOn());
if (o === p) { if (o) this.agendar(); return; }
if (!this.temModelo()) return;
n.coresCategoria(o);
if (o && n.coresCategoriaOcultas) n.coresCategoriaOcultas(m.ocultasEm("3d"));
this.agendar();
},
aplicar2D: function (m, n, o) {
var p = h(); delete this._sem2d[m];
if (!p || !p.ligadoEm(m) || (n && n.tipo === "desenho")) { delete this._cont2d[m]; return null; }
if (!o || !o.p6 || !n || !n.p6Estilos) {
this._sem2d[m] = "As cores por categoria nas plantas e cortes usam os estilos de objeto; eles ainda não carregaram (ou o modelador está desligado). Tente de novo em instantes.";
delete this._cont2d[m];
return null;
}
var q = c(), r = {};
var s = p.pintar2D(n, n.p6Estilos, {
catDe: function (t, u) {
var v = (t || "") + "|" + (u || "");
if (r[v]) return r[v];
var w = q && q.categoriaDaPeca ? q.categoriaDaPeca(t, u) : null;
return (r[v] = w || p.categoria({ ifc: u }));
},
ocultas: p.ocultasEm(m), paleta: p.paleta()
});
o.p6.estilos = s.estilos;
this._cont2d[m] = s.contagem;
this.agendar();
return s.dados;
},
paraImpressao: function (m, n, o) {
var p = h(); if (!p || !p.ligadoEm(m) || !p.imprimirComCores(m)) return null;
var q = a.BimModeloVista; if (!q || !q.ativo || !q.ativo() || !n || !n.p6Estilos) return null;
q.extraSvg(m, n, o);
if (!o.p6) return null;
var r = c();
var s = p.pintar2D(n, n.p6Estilos, {
catDe: function (t, u) { var v = r && r.categoriaDaPeca ? r.categoriaDaPeca(t, u) : null; return v || p.categoria({ ifc: u }); },
ocultas: p.ocultasEm(m), paleta: p.paleta()
});
o.p6.estilos = s.estilos;
return s.dados;
},
agendar: function () {
var m = this; if (this._agendado) return;
this._agendado = setTimeout(function () { m._agendado = null; try { m.sincronizar(); } catch (n) {} }, 40);
},
_contagemDe: function (m) {
if (this.tipoDe(m) === "3d") { var n = c(); try { return (n && n.coresCategoriaInfo ? n.coresCategoriaInfo().contagem : {}) || {}; } catch (o) { return {}; } }
return this._cont2d[m] || {};
},
sincronizar: function () {
var m = h(); if (!m) return;
var n = this, o = this.ativa(), p = this.chave(o), q = !!(p && m.ligadoEm(p));
[].forEach.call(document.querySelectorAll('[data-rv-vb="cores-cat"]'), function (t) {
t.setAttribute("aria-pressed", q ? "true" : "false");
t.disabled = !p;
t.title = q ? "Cores por categoria LIGADAS nesta vista (clique desliga). Pilares, vigas, componentes, pisos… cada um com a sua cor."
: "Cores por categoria: cada tipo de peça com uma cor (pilares, vigas, componentes paramétricos, pisos…). Só gráfico — não muda o modelo.";
});
try { if (a.BimRibbon && a.BimRibbon.setAtivo) { a.BimRibbon.setAtivo("cores-categoria", q); if (a.BimShell && a.BimShell.pintarFita) a.BimShell.pintarFita(); } } catch (t) {}
var r = document.getElementById("bim-grade"); if (!r) return;
var s = {};
[].forEach.call(r.querySelectorAll(".bim-tela"), function (t) {
var u = t.getAttribute("data-vista"), v = n.chave(u);
var w = v && m.ligadoEm(v);
var x = null; [].forEach.call(t.children, function (z) { if (z.className && String(z.className).indexOf("cc-leg") >= 0) x = z; });
if (!w) { if (x && x.parentNode) x.parentNode.removeChild(x); return; }
var y = s[v] || (s[v] = n._contagemDe(v));
n._pintarLegenda(t, x, u, v, m.legenda(y, v));
});
},
_pintarLegenda: function (m, n, o, p, q) {
var r = this, s = b(), t = i(k, "0") === "1";
if (!n) {
n = document.createElement("div"); n.className = "cc-leg"; n.setAttribute("role", "group");
n.setAttribute("aria-label", "Legenda das cores por categoria");
m.appendChild(n);
n.addEventListener("click", function (y) { r._clique(y, n); });
n.addEventListener("input", function (y) { r._cor(y); });
n.addEventListener("pointerdown", function (y) { y.stopPropagation(); });
n.addEventListener("wheel", function (y) { y.stopPropagation(); });
}
n.setAttribute("data-cc-vista", p); n.setAttribute("data-cc-tela", o);
n.setAttribute("data-cc-recolhida", t ? "1" : "0");
var u = s.ocultasEm(p), v = Object.keys(u).length, w = 0;
q.forEach(function (y) { w += y.n; });
var x = '<div class="cc-cab"><b class="cc-tit">Cores por categoria</b>' +
'<button type="button" class="cc-bt" data-cc-acao="painel" title="Editar as cores, voltar ao padrão, imprimir com as cores" aria-label="Editar as cores">' + this._ico("pincel") + "</button>" +
'<button type="button" class="cc-bt" data-cc-acao="recolher" title="' + (t ? "Abrir a legenda" : "Recolher a legenda") + '" aria-label="' + (t ? "Abrir a legenda" : "Recolher a legenda") + '" aria-expanded="' + (t ? "false" : "true") + '">' + (t ? "▸" : "▾") + "</button></div>";
if (!t) {
if (!q.length) x += '<div class="cc-vazio">' + (this._sem2d[p] ? f(this._sem2d[p]) : "Nenhuma peça nesta vista.") + "</div>";
else {
x += '<div class="cc-lista">';
q.forEach(function (y) {
x += '<div class="cc-it" data-cc-cat="' + y.id + '" data-cc-oculta="' + (y.oculta ? "1" : "0") + '">' +
'<label class="cc-cor" style="background:' + f(y.cor) + '" title="Mudar a cor de ' + f(y.nome) + '"><input type="color" class="cc-pick" data-cc-cor="' + y.id + '" value="' + f(y.cor) + '" aria-label="Cor de ' + f(y.nome) + '"></label>' +
'<button type="button" class="cc-nm" data-cc-nm="' + y.id + '" aria-pressed="' + (y.oculta ? "false" : "true") + '" title="' + f(y.nome) + ' — clique oculta/mostra; Shift+clique isola">' +
'<span class="cc-nome">' + f(y.nome) + '</span><span class="cc-n">' + y.n + "</span></button></div>";
});
x += "</div>";
x += '<div class="cc-pe">' + (v ? '<button type="button" class="cc-todas" data-cc-acao="todas">Mostrar todas (' + v + " oculta" + (v > 1 ? "s" : "") + ")</button>" : '<span class="cc-dica">Clique oculta · Shift+clique isola</span>') + "</div>";
}
}
if (n._ccHtml !== x) { n._ccHtml = x; n.innerHTML = x; }
},
_ico: function (m) { try { return (a.IconesBim || a.Icones) ? (a.IconesBim || a.Icones).get(m, 16) : ""; } catch (n) { return ""; } },
_vistaDe: function (m) { return m ? m.getAttribute("data-cc-vista") : null; },
_clique: function (m, n) {
var o = h(), p = this._vistaDe(n), q = m.target, r = q.closest ? q.closest("[data-cc-nm]") : null, s = q.closest ? q.closest("[data-cc-acao]") : null;
if (!o || !p) return;
if (r) {
var t = r.getAttribute("data-cc-nm"), u = [].map.call(n.querySelectorAll("[data-cc-cat]"), function (w) { return w.getAttribute("data-cc-cat"); });
if (m.shiftKey || m.altKey) o.isolar(p, t, u); else o.alternarOculta(p, t);
this.aplicar(p); this.sincronizar();
return;
}
if (!s) return;
var v = s.getAttribute("data-cc-acao");
if (v === "todas") { o.mostrarTodas(p); this.aplicar(p); this.sincronizar(); }
else if (v === "recolher") { j(k, i(k, "0") === "1" ? "0" : "1"); this.sincronizar(); }
else if (v === "painel") this.abrirPainel();
},
_cor: function (m) {
var n = m.target; if (!n || !n.getAttribute || n.getAttribute("data-cc-cor") == null) return;
this.mudarCor(n.getAttribute("data-cc-cor"), n.value);
},
mudarCor: function (m, n) {
var o = h(); if (!o) return false;
var p = o.definirCor(m, n); if (!p.ok) { d(p.motivo, "erro"); return false; }
this.repintarTudo();
return true;
},
repintarTudo: function () {
var m = h(), n = c(), o = this;
try { if (n && n.coresCategoriaRepintar) n.coresCategoriaRepintar(); } catch (p) {}
if (a.Bim2D && a.Bim2D._cache) Object.keys(a.Bim2D._cache).forEach(function (p) { if (m && m.ligadoEm(p)) { try { a.Bim2D.redesenhar(p, false); } catch (q) {} } });
this.agendar();
},
abrirPainel: function () {
var m = this, n = h(); if (!n || !a.UI || !a.UI.modal) return false;
var o = this.chave(), p = n.paleta();
var q = n.CATEGORIAS.map(function (v) {
var w = p[v.id].toLowerCase() !== v.cor.toLowerCase();
return '<tr data-cc-linha="' + v.id + '"><td style="width:46px"><input type="color" data-cc-cor="' + v.id + '" value="' + f(p[v.id]) + '" aria-label="Cor de ' + f(v.nome) + '"></td>' +
"<td><b>" + f(v.nome) + '</b><br><span class="muted" style="font-size:11px">' + f(v.dica) + "</span></td>" +
'<td style="font-size:11px;white-space:nowrap" class="muted">' + (w ? "personalizada" : "padrão RA") + "</td></tr>";
}).join("");
var r = o && o !== "3d"
? '<label style="display:flex;gap:8px;align-items:center;margin:10px 0 0"><input type="checkbox" data-cc-imp' + (n.imprimirComCores(o) ? " checked" : "") + '> <span>Imprimir esta vista (folha, PDF) <b>com</b> as cores — por padrão sai sem elas</span></label>'
: '<p class="muted" style="font-size:11px;margin:10px 0 0">Folhas, PDF e DXF saem sem as cores por padrão; nas plantas e cortes há a opção de imprimir com elas (Propriedades da vista ou aqui).</p>';
var s = '<p class="muted" style="margin:0 0 8px">Cada categoria de peça numa cor. É só gráfico: o modelo não muda, e desligar devolve o visual de antes. As cores valem para todas as vistas (ficam neste aparelho, por usuário); ligar e desligar é por vista.</p>' +
'<p class="muted" style="margin:0 0 8px;font-size:12px"><b>Quando os filtros também estão ligados:</b> a cor por categoria substitui a cor da peça; os filtros de visibilidade (V/G, conjuntos, isolar, 4D) continuam escondendo o que escondem; a pintura de conjunto, o 4D e a seleção ficam por cima; a cor por sistema hidrossanitário é exclusiva (ligar uma desliga a outra).</p>' +
'<div style="max-height:54vh;overflow:auto"><table class="tbl" style="width:100%;font-size:12px"><tbody>' + q + "</tbody></table></div>" + r;
a.UI.modal("Cores por categoria", s, [
{ texto: "Voltar ao padrão", classe: "ghost", onClick: function () { n.voltarPadrao(); m.repintarTudo(); m.abrirPainel(); e("Cores por categoria: paleta padrão RA restaurada."); } },
{ texto: "Fechar", classe: "primary", onClick: function () { a.UI.fecharModal(); } }
]);
var t = document.getElementById("modal-bg") || document;
[].forEach.call(t.querySelectorAll("input[data-cc-cor]"), function (v) {
v.addEventListener("input", function () { m.mudarCor(v.getAttribute("data-cc-cor"), v.value); var w = v.closest("tr"); if (w) { var x = w.querySelectorAll("td")[2]; if (x) x.textContent = "personalizada"; } });
});
var u = t.querySelector("input[data-cc-imp]");
if (u) u.addEventListener("change", function () { n.definirImprimir(o, u.checked); e(u.checked ? "Esta vista vai para a folha e o PDF COM as cores." : "Esta vista vai para a folha e o PDF sem as cores (padrão)."); try { m._invalidarFolhas(); } catch (v) {} });
return true;
},
_invalidarFolhas: function () { var m = a.BimFolhaUI; if (m && m._desenhos) m._desenhos = {}; },
secaoVista: function (m) {
var n = h(), o = this.chave(m); if (!n || !o) return null;
var p = n.ligadoEm(o), q = [{ id: "cc:on", rotulo: "Cores por categoria", tipo: "sim-nao", valor: p }];
if (o !== "3d") q.push({ id: "cc:imprimir", rotulo: "Imprimir com as cores", tipo: "sim-nao", valor: n.imprimirComCores(o) });
q.push({ id: "cc:painel", rotulo: "Paleta", tipo: "botao", rotuloBotao: "Editar as cores…", fn: function () { l.abrirPainel(); } });
return { nome: "Cores por categoria", params: q };
},
mudarVista: function (m, n, o) {
var p = h(), q = this.chave(m); if (!p || !q) return false;
var r = !!o && o !== "false";
if (n === "cc:on") { if (r !== p.ligadoEm(q)) this.alternar(m); return true; }
if (n === "cc:imprimir") { p.definirImprimir(q, r); this._invalidarFolhas(); return true; }
return false;
},
botaoBarra: function (m, n) {
var o = this, p = m("button", "rv-vb");
p.type = "button"; p.setAttribute("data-rv-vb", "cores-cat"); p.setAttribute("aria-pressed", "false");
p.setAttribute("aria-label", "Cores por categoria"); p.title = "Cores por categoria: cada tipo de peça com uma cor";
p.innerHTML = n("paleta", 14) + "<span>Cores</span>";
p.onclick = function () { o.alternar(); };
return p;
},
registrar: function (m, n) {
this._G = n || this._G;
var o = this, p = a.BimRibbon; if (!p || !m) return false;
p.acrescentar("vista", "Vista", "Gráficos", [
{ id: "cores-categoria", rotulo: "Cores por\ncategoria", icone: "paleta", grande: true, tipo: "alterna", dica: "Cada categoria de peça numa cor — pilares, vigas, contraventamento, terças, lajes, piso industrial, componentes paramétricos, fundações, paredes, esquadrias, ligações. Por vista (3D, planta, corte, elevação), só gráfico: não muda o modelo. Também no botão \"Cores\" da barra de baixo." },
{ id: "cores-categoria-paleta", rotulo: "Paleta de\ncategorias", icone: "pincel", dica: "Editar a cor de cada categoria, voltar ao padrão RA e escolher imprimir a vista com as cores." }
]);
m["cores-categoria"] = function () { o.alternar(); return true; };
m["cores-categoria-paleta"] = function () { o.abrirPainel(); return true; };
this._ligarEventos();
return true;
},
_eventos: false,
_ligarEventos: function () {
var m = this; if (this._eventos) return; this._eventos = true;
try {
a.addEventListener("bim:modelos", function () { m.reaplicar3d(); });
a.addEventListener("bim:cores-cat", function (n) {
var o = h(), p = !!(n && n.detail && n.detail.on);
if (o && o.ligadoEm("3d") !== p) o.ligar("3d", p);
m.agendar();
});
} catch (n) {}
},
aoMudarVista: function () { this.agendar(); },
vistaSaiu: function (m) { var n = h(); if (n && m) { n.esquecerVista(m); delete this._cont2d[m]; delete this._sem2d[m]; } }
};
a.BimCoresCatUI = l;
if (typeof module !== "undefined" && module.exports) module.exports = l;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
