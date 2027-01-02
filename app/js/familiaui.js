/*RA:94ba748317ba70041c9b17914d8cb29f:3d9891338260dbc7f66378dcbe7cafd3*/
(function (a) {
"use strict";
function b() { return a.Familia; }
function c(i) { return String(i == null ? "" : i).replace(/[&<>"]/g, function (j) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[j]; }); }
function d(i, j) { try { if (a.UI && UI.toast) UI.toast(i, j || "info"); } catch (k) {} }
function e(i, j) { return Object.keys(i).map(function (k) { return '<option value="' + c(k) + '"' + (k === j ? " selected" : "") + ">" + c(i[k]) + "</option>"; }).join(""); }
function f(i, j, k) {
try {
var l = new Blob([j], { type: k || "application/json" }), m = URL.createObjectURL(l), n = document.createElement("a");
n.href = m; n.download = i; document.body.appendChild(n); n.click(); n.remove();
setTimeout(function () { URL.revokeObjectURL(m); }, 4000);
return true;
} catch (o) { d("Não consegui gerar o arquivo: " + o.message, "erro"); return false; }
}
var g = [["acs", "Só acessíveis", /^acs-/], ["inc", "Só incêndio", /^inc-/]];
var h = {
_ctx: null, _el: null, _modo: "biblioteca", _edit: null, _busca: "", _tiposSel: {},
configurar: function (i) { this._ctx = i || {}; this._ixTarefa = null; this._ixOlhar = null; },
biblioteca: function (i) {
var j = {}, k = [];
(a.FamiliasRA ? (i && i.semCopia ? this._raGuardada() : FamiliasRA.lista()) : []).forEach(function (q) { q._origem = "ra"; j[q.id] = q; });
(a.FamiliasOrc ? FamiliasOrc.lista() : []).forEach(function (q) { q._origem = "ra"; j[q.id] = q; });
(a.FamiliasTelhado ? FamiliasTelhado.lista() : []).forEach(function (q) { q._origem = "ra"; j[q.id] = q; });
(a.FamiliasMarcenaria ? FamiliasMarcenaria.lista() : []).forEach(function (q) { q._origem = "ra"; j[q.id] = q; });
var l = !!(a.BimPrevia && BimPrevia.hidro && BimPrevia.hidro()), m = this;
var n = !!(!l && i && i.registro && a.FamHidMigra && FamHidMigra.precisaHidro);
if ((l || n) && !a.HidFamilias && a.Carregar && Carregar.temGrupo && Carregar.temGrupo("hidro") && !this._hidroPedido) {
this._hidroPedido = true;
Carregar.grupo("hidro").then(function () { try { m._sincronizarVisor(); if (m._el && m._modo === "biblioteca") m.render(); } catch (q) {} }, function () { m._hidroPedido = false; });
}
try { if (l && a.HidFamilias) HidFamilias.todas().forEach(function (q) { q._origem = "ra"; j[q.id] = q; }); } catch (q) {}
try {
if (n && a.HidFamilias) {
var o = {}; FamHidMigra.alvos().forEach(function (q) { o[q] = 1; }); Object.keys(FamHidMigra.tabela()).forEach(function (q) { o[q] = 1; });
HidFamilias.todas().forEach(function (q) { if (o[q.id]) { q._origem = "ra"; j[q.id] = q; } });
}
} catch (q) {}
try { if (l && a.ClimFamilias) ClimFamilias.todas().forEach(function (q) { q._origem = "ra"; j[q.id] = q; }); } catch (q) {}
try { if (l && a.HidTanques) HidTanques.familias().forEach(function (q) { q._origem = "ra"; j[q.id] = q; }); } catch (q) {}
try { if (l && a.HidPiscinaFam) HidPiscinaFam.todas().forEach(function (q) { q._origem = "ra"; j[q.id] = q; }); } catch (q) {}
var p = []; try { p = (this._ctx && this._ctx.listar) ? this._ctx.listar() : []; } catch (q) { p = []; }
p.forEach(function (q) { if (q && q.id) j[q.id] = (j[q.id] && j[q.id]._origem === "ra" && !q._escopo) ? m._completarGuardada(q, j[q.id]) : q; });
Object.keys(j).forEach(function (q) { if (!j[q].oculta || (i && i.registro)) k.push(j[q]); });
k.sort(function (q, r) { return String(q.categoria).localeCompare(String(r.categoria)) || String(q.nome).localeCompare(String(r.nome)); });
return k;
},
olhar: function (i) {
var j = this._ixOlhar;
if (!j) {
j = Object.create(null); var k = this.biblioteca({ registro: true, semCopia: true }), l; for (l = 0; l < k.length; l++) if (!(k[l].id in j)) j[k[l].id] = k[l];
this._ixOlhar = j; var m = this; try { setTimeout(function () { m._ixOlhar = null; }, 0); } catch (n) { this._ixOlhar = null; }
}
return j[i] || null;
},
_raGuardada: function () {
var i = a.FamiliasRA, j = this._raG, k; if (!i.olharLista) return i.lista(); k = i.olharLista();
if (!j || j.de.length !== k.length || !k.every(function (l, m) { return l === j.de[m]; })) j = this._raG = { de: k, c: JSON.parse(JSON.stringify(k)) };
return j.c;
},
obter: function (i) {
var j = this._ixTarefa;
if (!j) {
j = {}; var k = this.biblioteca({ registro: true });
for (var l = 0; l < k.length; l++) if (!Object.prototype.hasOwnProperty.call(j, k[l].id)) j[k[l].id] = k[l];
this._ixTarefa = j; var m = this;
try { setTimeout(function () { m._ixTarefa = null; }, 0); } catch (n) { this._ixTarefa = null; }
}
return Object.prototype.hasOwnProperty.call(j, i) ? j[i] : null;
},
_completarGuardada: function (i, j) {
if (!i || !j || !i.tipos || !j.tipos) return i;
var k = {}, l = {}, m = {}; i.tipos.forEach(function (A) { if (A && A.id) k[A.id] = 1; }); (i.parametros || []).forEach(function (A) { if (A && A.nome) l[A.nome] = 1; });
(j.parametros || []).forEach(function (A) { if (A && A.nome) m[A.nome] = 1; });
var n = Object.keys(l).every(function (A) { return m[A]; });
var o = n ? (j.parametros || []).filter(function (A) { return A && A.nome && !l[A.nome]; }) : [];
var p = {}; Object.keys(l).forEach(function (A) { p[A] = 1; }); o.forEach(function (A) { p[A.nome] = 1; });
var q = j.tipos.filter(function (A) { return A && A.id && !k[A.id] && Object.keys(A.valores || {}).every(function (B) { return p[B]; }); });
var r = ["solidos", "conectores", "quantitativo", "sistemas"], s = n && r.some(function (A) { return j[A] !== undefined && JSON.stringify(i[A]) !== JSON.stringify(j[A]); });
var t = {}; (j.parametros || []).forEach(function (A) { if (A && A.nome && A.formula) t[A.nome] = A; });
var u = n && (i.parametros || []).some(function (A) { return A && A.formula && t[A.nome] && t[A.nome].formula !== A.formula; });
var v = {}, w = {}, x = []; o.forEach(function (A) { v[A.nome] = 1; }); j.tipos.forEach(function (A) { if (A && A.id) w[A.id] = A.valores || {}; });
if (n) (i.parametros || []).forEach(function (A) { if (A && A.nome && !A.formula) (j.parametros || []).forEach(function (B) { if (B && B.nome === A.nome && JSON.stringify(B.valor) === JSON.stringify(A.valor)) v[A.nome] = 1; }); });
i.tipos.forEach(function (A, B) { var C = A && A.id && w[A.id]; if (C) Object.keys(C).forEach(function (D) { if (v[D] && !(A.valores && Object.prototype.hasOwnProperty.call(A.valores, D))) x.push([B, D, C[D]]); }); });
if (!q.length && !o.length && !s && !u && !x.length) return i;
var y = JSON.parse(JSON.stringify(i));
if (s) { var z = {}; j.tipos.forEach(function (A) { if (A && A.corAntes) z[A.id] = A.corAntes; }); y.tipos.forEach(function (A) { var B = A && z[A.id]; if (B && A.valores && !A.corAntes) Object.keys(B).forEach(function (C) { if (A.valores[C] === B[C][0]) A.valores[C] = B[C][1]; }); }); }
if (u) y.parametros.forEach(function (A) { var B = A && A.formula && t[A.nome]; if (B && B.formula !== A.formula) { A.formula = B.formula; if (B.descricao) A.descricao = B.descricao; } });
if (s) r.forEach(function (A) { if (j[A] !== undefined) y[A] = JSON.parse(JSON.stringify(j[A])); });
if (o.length) y.parametros = (y.parametros || []).concat(JSON.parse(JSON.stringify(o)));
x.forEach(function (A) { var B = y.tipos[A[0]]; B.valores = B.valores || {}; B.valores[A[1]] = A[2]; });
if (q.length) y.tipos = y.tipos.concat(JSON.parse(JSON.stringify(q)));
return y;
},
_esquecerIndice: function () { this._ixTarefa = null; this._ixOlhar = null; this._esquecerPaleta(); },
_esquecerPaleta: function () { try { if (a.BimPropsUI && a.BimPropsUI.esquecerContexto) a.BimPropsUI.esquecerContexto(); } catch (i) {} },
_sincronizarVisor: function () { this._esquecerPaleta(); try { if (a.BIM && BIM.familiasDefinir) BIM.familiasDefinir(this.biblioteca({ registro: true })); } catch (i) {} },
montar: function (i) { this._el = i; this.render(); },
render: function () {
if (!this._el) return;
if (this._modo === "editor" && this._edit) this._renderEditor(); else this._renderBiblioteca();
},
_renderBiblioteca: function () {
var i = this, j = this.biblioteca(), k = this._busca.toLowerCase(), l = (b() && b().CATEGORIAS) || {};
var m = a.HidBiblioteca && a.HidBiblioteca.aplicarFiltro && a.BimPrevia && BimPrevia.hidro && BimPrevia.hidro() ? a.HidBiblioteca : null, n = m ? m.memorialDoProjeto() : false, o = m ? m.lerFiltro(null, n) : null, p = {}, q = null;
if (m) {
this._cssFiltro(m);
var r = [];
j.forEach(function (z) {
if (k && (z.nome + " " + (l[z.categoria] || "")).toLowerCase().indexOf(k) >= 0 || !k) {
var A = m.selos(z, i._tiposSel[z.id] || ((z.tipos || [])[0] || {}).id || "", { nativa: z._origem === "ra" });
p[z.id] = { id: z.id, origemFam: A.origem.id, calculo: A.calculo }; r.push(p[z.id]);
}
});
q = m.contagens(r, o);
}
var s = '<div class="fe-topo"><button class="btn sm primary" data-fe="nova">+ Nova família</button>' +
(a.FamiliaImportUI && FamiliaImportUI.ativo() ? '<label class="btn sm" style="position:relative;overflow:hidden" title="Família do OrçaPRO (.opfam), convertida pelo plugin OrçaPRO for Revit (.opfam), do Revit direto (.rfa) ou uma pasta em .zip">Importar família<input type="file" multiple accept=".opfam,.rfa,.txt,.zip,application/json" data-fe="importar" style="position:absolute;inset:0;opacity:0;cursor:pointer"></label>'
: '<label class="btn sm" style="position:relative;overflow:hidden">Importar .opfam<input type="file" accept=".opfam,application/json" data-fe="importar" style="position:absolute;inset:0;opacity:0;cursor:pointer"></label>') +
(a.FamiliaImportUI && FamiliaImportUI.ativo() && a.HidBiblioteca ? '<label class="btn sm" style="position:relative;overflow:hidden" title="A pasta de famílias que o plugin OrçaPRO for Revit exportou do seu Revit (Integração › Exportar Famílias, ou a pasta OrcaPRO-Biblioteca-Escritorio). Uso restrito ao licenciado: as famílias ficam só na sua biblioteca.">Biblioteca do escritório<input type="file" multiple webkitdirectory accept=".opfam" data-fe="escritorio" style="position:absolute;inset:0;opacity:0;cursor:pointer"></label>' : "") +
'<input class="fe-busca" data-fe="busca" placeholder="Buscar família" value="' + c(this._busca) + '"></div>' +
(m ? m.htmlControles(o, q, n) : "") +
(this._filtroId ? '<p class="fe-ajuda" data-fe-filtro="' + c(this._filtroRotulo || "") + '">Filtro: <b>' + c(this._filtroRotulo || "") + '</b> <button class="btn sm ghost" data-fe="limpar-filtro">Mostrar todas as famílias</button></p>' : "") +
'<p class="fe-ajuda">' + g.map(function (z) { var A = i._filtroRotulo === z[1]; return '<button class="btn sm' + (A ? " primary" : " ghost") + '" data-fe="atalho" data-atalho="' + z[0] + '" aria-pressed="' + A + '">' + z[1] + "</button>"; }).join(" ") + "</p>" +
'<p class="fe-ajuda">Escolha o tipo e clique <b>Colocar</b>; depois clique no modelo. Porta e janela vão numa parede criada aqui e abrem o vão.</p>';
var t = {}, u = 0;
j.forEach(function (z) {
if (i._filtroId && !i._filtroId.test(z.id)) return;
if (k && (z.nome + " " + (l[z.categoria] || "")).toLowerCase().indexOf(k) < 0) return;
if (m && !m.aplicarFiltro([p[z.id]], o).length) { u++; return; }
(t[z.categoria] = t[z.categoria] || []).push(z);
});
var v = Object.keys(t), w = a.RetratoPeca, x = !!(w && w.vitrine && w.disponivel()), y = x ? a.HidGaleria : null;
if (!v.length) s += '<p class="fe-vazio">Nenhuma família encontrada' + (u ? " neste filtro (" + u + " escondida(s): mude a origem ou desligue \"Só as que entram no cálculo\")" : "") + ".</p>";
v.forEach(function (z) {
s += '<div class="fe-grupo"><div class="fe-grupo-t">' + c(l[z] || z) + "</div>";
t[z].forEach(function (A) {
var B = i._tiposSel[A.id] || ((A.tipos || [])[0] || {}).id || "";
var C = A._origem === "ra" ? "RA" : (A._origem === "importada" ? "Importada" : "Minha");
var D = A.geometria === "malha" && A.importada ? A.importada : null, E = !!(D && D.geometriaPendente);
var F = !D && A.geometria === "mob", G = null;
try { G = y && y.foto ? y.foto({ famId: A.id }) : null; } catch (K) { G = null; }
if (G && G.famFoto) G = null;
var H = D ? null : i._fotoCat(A);
if (H) G = null;
var I = D || !a.FamFicha ? A.descricao : FamFicha.descricao(A);
var J = !(D && A.miniatura) && (x || F || !!H);
s += '<div class="fe-card' + (D || J ? " fe-card-imp" : "") + (x ? " fe-card-foto" : "") + '" data-fam="' + c(A.id) + '">' + (J ? '<div class="fe-mini' + (G || H ? " fe-mini-cat" : "") + '"' + (D ? "" : ' style="cursor:pointer"') + ">" + (H ? i._imgCat(H) : '<img alt="" data-fe="mini" ' + (G ? 'src="' + c(G.src) + '"' : 'data-mini="' + c(A.id) + '"') + ">") + "</div>" : D ? '<div class="fe-mini">' + (A.miniatura ? '<img alt="" data-fe="mini" src="' + c(A.miniatura) + '">' : '<span aria-hidden="true">' + c((D.categoriaNome || "").slice(0, 1)) + "</span>") + "</div>" : "") +
'<div class="fe-card-l1"><b>' + c(A.nome) + '</b><span class="fe-badge fe-b-' + c(A._origem || "minha") + '">' + C + "</span>" + (m ? m.htmlSelos(p[A.id]) : "") + (E ? '<span class="fe-badge fe-b-pendente" title="Veio do .rfa: tipos e parâmetros, sem a forma 3D">Geometria pendente</span>' : "") + "</div>" +
(D ? '<div class="fe-card-d">' + c(D.categoriaNome || "") + " · " + (A.tipos || []).length + " tipo(s) · " + (A.parametros || []).length + " parâmetro(s)" + (D.triangulos ? " · " + D.triangulos + " triângulos" : "") + "</div>" : "") +
(I ? '<div class="fe-card-d">' + c(I) + "</div>" : "") +
(a.FamAutoria ? '<div class="fe-card-d fe-card-autor">' + c(FamAutoria.texto(FamAutoria.de(A))) + "</div>" : "") +
i._htmlEscritorio(A) +
'<div class="fe-card-l2"><select data-fe="tipo" aria-label="Tipo">' + (A.tipos || []).map(function (K) { return '<option value="' + c(K.id) + '"' + (K.id === B ? " selected" : "") + ">" + c(K.nome) + "</option>"; }).join("") + "</select>" +
'<button class="btn sm primary" data-fe="colocar">Colocar</button>' + (!D && a.FamFicha ? '<button class="btn sm" data-fe="ficha" title="Foto, descrição, medidas e desenho cotado">Ficha</button>' : "") + '<button class="btn sm" data-fe="editar">' + (A._origem === "ra" ? "Ver / duplicar" : "Editar") + "</button>" +
'<button class="btn sm" data-fe="exportar" title="Exportar como Família OrçaPRO (.opfam)">.opfam</button>' +
(a.FamiliaRevit && a.BimPrevia && BimPrevia.modelador() && !D ? '<button class="btn sm" data-fe="revit" title="Exportar a fonte JSON da família para o pipeline RA do Revit (.rfa)">Revit</button>' : "") +
(E ? '<button class="btn sm" data-fe="converter" title="Como trazer a forma 3D pelo plugin OrçaPRO for Revit">Converter geometria</button>' : "") +
(D && a.FamiliaImportUI ? '<button class="btn sm ghost" data-fe="minha" title="Guardar também na sua biblioteca (aparece em todas as suas obras)">Minha biblioteca</button>' : "") +
(A._origem !== "ra" ? '<button class="btn sm ghost" data-fe="excluir" title="Excluir da biblioteca">Excluir</button>' : "") + "</div></div>";
});
s += "</div>";
});
this._el.innerHTML = '<div class="fe">' + s + "</div>";
this._ligarBiblioteca();
this._miniaturas();
},
_fotoCat: function (i) {
var j = a.FamFotos; if (!j) return null;
if (a.FamFicha) return FamFicha.foto(i, this._tiposSel[i.id] || "");
var k = this._tiposSel[i.id], l = null;
if (k) (i.tipos || []).forEach(function (m) { if (m.id === k) l = m; });
return j.de(i.id, l);
},
_imgCat: function (i) {
return '<img alt="' + c(i.produto) + '" data-fe="mini" data-famfoto="1" loading="lazy" src="' + c(i.foto) + '" title="' + c(a.FamFotos.dica(i)) + '">';
},
_trocarFotoCat: function (i) {
var j = a.FamFotos, k = i.getAttribute("data-fam"), l = i.querySelector(".fe-mini"), m = this.obter(k);
if (!j || !l || !m) return false;
var n = !!l.querySelector("img[data-famfoto]"), o = this._fotoCat(m);
if (!o && !n) return false;
l.className = "fe-mini" + (o ? " fe-mini-cat" : "");
l.innerHTML = o ? this._imgCat(o) : '<img alt="" data-fe="mini" data-mini="' + c(k) + '">';
if (!o) { var p = l.querySelector("img"), q = this, r = a.RetratoPeca;
if (r && r.disponivel && r.disponivel()) { var s = q._fotoDe(p, function (t) { q._porFoto(p, t); }); if (s) p.src = s; }
else this._porFoto(p, ""); }
return true;
},
_miniaturas: function () {
var i = this._el, j = a.FamiliasMob, k = a.RetratoPeca, l = this;
if (this._vitrine) { this._vitrine.parar(); this._vitrine = null; }
if (i && k && k.vitrine && k.disponivel()) {
this._vitrine = k.vitrine(null, { itens: i.querySelectorAll("img[data-mini]"), foto: function (n, o) { return l._fotoDe(n, o); }, por: function (n, o) { l._porFoto(n, o); } });
return;
}
if (!i || !j || !j.miniatura) return;
var m = Array.prototype.slice.call(i.querySelectorAll("img[data-mini]"));
(function n() {
var o = 0;
while (m.length && o < 3) {
var p = m.shift(); o++;
try { var q = p.getAttribute("data-mini"), r = l._tiposSel[q] || ""; var s = j.miniatura(q, r); if (s) p.src = s; } catch (t) {}
}
if (m.length) setTimeout(n, 0);
})();
},
_fotoDe: function (i, j) {
var k = i.getAttribute("data-mini"), l = this.obter(k), m = a.RetratoPeca; if (!l) { setTimeout(function () { j(""); }, 0); return ""; }
return m.pedir(k, this._tiposSel[k] || ((l.tipos || [])[0] || {}).id || "", m.medida("cartao", l.categoria), j);
},
_porFoto: function (i, j) {
var k = a.FamiliasMob, l = i.getAttribute("data-mini");
if (!j && k && k.miniatura) { try { j = k.miniatura(l, this._tiposSel[l] || ""); } catch (m) { j = ""; } }
if (j) i.src = j; else if (i.parentNode) i.parentNode.className += " fe-mini-vazia";
},
_cssFiltro: function (i) {
try { var j = a.document; if (j && j.head && !j.getElementById("fil-css")) { var k = j.createElement("style"); k.id = "fil-css"; k.textContent = i.cssFiltro(); j.head.appendChild(k); } } catch (l) {}
},
_ligarBiblioteca: function () {
var i = this, j = this._el;
j.onclick = function (k) {
var l = k.target.closest ? k.target.closest("[data-fil-origem]") : null;
if (l && a.HidBiblioteca) { var m = a.HidBiblioteca; m.gravarFiltro(null, { origem: l.getAttribute("data-fil-origem") }, m.memorialDoProjeto()); i.render(); return; }
var n = k.target.closest ? k.target.closest("[data-fe]") : null; if (!n) return;
var o = n.getAttribute("data-fe"), p = n.closest(".fe-card"), q = p ? p.getAttribute("data-fam") : null, r = q ? i.obter(q) : null;
if (o === "limpar-filtro") { i._filtroId = null; i._filtroRotulo = ""; i.render(); }
else if (o === "atalho") { var s = g.filter(function (u) { return u[0] === n.getAttribute("data-atalho"); })[0], t = i._filtroRotulo === s[1]; i._filtroId = t ? null : s[2]; i._filtroRotulo = t ? "" : s[1]; i.render(); }
else if (o === "nova") { i.editar(b().nova("Família nova", "generico"), true); }
else if (o === "colocar" && r) { i.colocar(r, i._tiposSel[r.id] || ((r.tipos || [])[0] || {}).id); }
else if ((o === "ficha" || o === "mini") && r && !(r.geometria === "malha" && r.importada)) { i.abrirFicha(r); }
else if (o === "editar" && r) { i.editar(r, r._origem !== "ra"); }
else if (o === "exportar" && r) { i.exportar(r); }
else if (o === "revit" && r) { i.exportarRevit(r); }
else if (o === "converter" && r && a.FamiliaImportUI) { FamiliaImportUI.explicarConversao(r); }
else if (o === "minha" && r && a.FamiliaImportUI) { FamiliaImportUI.paraMinha(r); }
else if (o === "excluir" && r) { i._pedirExclusao(r); }
};
j.onchange = function (k) {
var l = k.target, m = l.getAttribute && l.getAttribute("data-fe");
if (l.hasAttribute && l.hasAttribute("data-fil-calc") && a.HidBiblioteca) { var n = a.HidBiblioteca; n.gravarFiltro(null, { soCalculo: !!l.checked }, n.memorialDoProjeto()); i.render(); return; }
if (m === "tipo") { var o = l.closest(".fe-card"); if (o) {
i._tiposSel[o.getAttribute("data-fam")] = l.value;
if (i._trocarFotoCat(o)) return;
var p = o.querySelector("img[data-mini]"), q = a.RetratoPeca;
if (p && q && q.disponivel && q.disponivel()) { var r = i._fotoDe(p, function (w) { if (w) p.src = w; }); if (r) p.src = r; }
} }
if (m === "mapear" && l.value) { var s = l.closest(".fe-card"), t = s ? i.obter(s.getAttribute("data-fam")) : null; if (t) i.mapearEscritorio(t, l.value); }
if (m === "escritorio" && l.files && l.files.length) { var u = Array.prototype.slice.call(l.files); l.value = ""; i.importarEscritorio(u); }
if (m === "importar" && l.files && l.files[0]) {
if (a.FamiliaImportUI && FamiliaImportUI.ativo()) { var v = Array.prototype.slice.call(l.files); l.value = ""; FamiliaImportUI.interceptar(v, function (w) { d("\"" + w[0].name + "\" não tem família (.opfam ou .rfa) dentro.", "aviso"); }).forEach(function (w) { d("\"" + w.name + "\" não é família (.opfam, .rfa ou .zip).", "aviso"); }); }
else i.importarArquivo(l.files[0]);
}
};
j.oninput = function (k) { if (k.target.getAttribute && k.target.getAttribute("data-fe") === "busca") { i._busca = k.target.value; var l = k.target.selectionStart; i.render(); var m = j.querySelector('[data-fe="busca"]'); if (m) { m.focus(); try { m.setSelectionRange(l, l); } catch (n) {} } } };
},
abrirFicha: function (i) {
var j = a.HidFichaPecaUI, k = a.Carregar, l = i.id, m = this._tiposSel[i.id] || "";
if (j && j.abrirFamilia) return j.abrirFamilia(l, m);
if (k && k.grupo && k.temGrupo && k.temGrupo("hidro")) k.grupo("hidro").then(function () { if (a.HidFichaPecaUI) a.HidFichaPecaUI.abrirFamilia(l, m); }, function () { d("Não consegui abrir a ficha. Confira a conexão e tente de novo.", "aviso"); });
return null;
},
_htmlEscritorio: function (i) {
var j = a.HidBiblioteca, k = i && i.importada;
if (!j || !k || !k.escritorio) return "";
var l = j.classificar(i, null), m = j.MOTORES[l.motor] || {}, n = j.precisaMapear(i);
var o = '<div class="fe-card-d fe-esc"><span class="fe-badge fe-b-escritorio" title="Família do escritório (uso restrito ao licenciado; não redistribuir)">Escritório</span> ' +
(n ? '<b>' + (l.motor === "generica" ? "Peça genérica: não entra no cálculo." : "Reconhecida com dúvida (" + c(m.rotulo) + ").") + "</b> O que ela é?" :
"Reconhecida: <b>" + c(m.rotulo) + "</b>" + (l.por === "usuario" ? " (sua escolha)" : "") + (k.escritorio.fabricante ? " · " + c(k.escritorio.fabricante) : ""));
if (n || l.por === "usuario") o += ' <select data-fe="mapear" aria-label="Mapear para"><option value="">Mapear para…</option>' + Object.keys(j.MOTORES).map(function (p) { return '<option value="' + c(p) + '"' + (l.por === "usuario" && p === l.motor ? " selected" : "") + ">" + c(j.MOTORES[p].rotulo) + "</option>"; }).join("") + "</select>";
return o + "</div>";
},
mapearEscritorio: function (i, j) {
var k = a.HidBiblioteca; if (!k || !k.mapear(i, j)) return false;
try { k.preparar(i, { escritorio: true }); } catch (l) {}
this._salvar(i); this._sincronizarVisor(); this.render();
d("\"" + i.nome + "\" agora é " + k.MOTORES[j].rotulo + " — vale em todas as obras.", "ok");
return true;
},
importarEscritorio: function (i) {
var j = this, k = (i || []).filter(function (l) { return /\.opfam$/i.test(l && l.name) && !/(^|[\\\/])_/.test(l.webkitRelativePath || ""); });
if (!k.length) { d("Nenhum .opfam na pasta. Exporte pelo plugin OrçaPRO for Revit (Integração › Exportar Famílias).", "aviso"); return Promise.resolve(null); }
if (!a.FamiliaImportUI) return Promise.resolve(null);
return FamiliaImportUI.receber(k, { escritorio: true, minha: true }).then(function (l) {
var m = a.HidBiblioteca, n = m ? m.resumo((l && l.importadas) || []) : null;
if (n) d("Biblioteca do escritório: " + n.total + " família(s), " + n.reconhecidas + " reconhecida(s)" + (n.genericas.length ? ", " + n.genericas.length + " genérica(s) — escolha o que cada uma é no cartão" : "") + ".", n.genericas.length ? "aviso" : "ok", 9000);
j.render();
return l;
});
},
colocar: function (i, j) {
this._sincronizarVisor();
if (this._ctx && this._ctx.colocar) this._ctx.colocar(i, j);
else if (a.BIM && BIM.editarArmar) BIM.editarArmar("familia", { famId: i.id, tipoId: j });
},
exportar: function (i) {
var j = JSON.parse(JSON.stringify(a.FamiliaMalha ? FamiliaMalha.embutir(i) : i)); delete j._origem; delete j._escopo;
var k = this._ctx && this._ctx.autor ? this._ctx.autor : "", l = a.FamAutoria ? FamAutoria.paraArquivo(j, i, k) : k;
var m = OpFormato.familiaParaArquivo(j, { app: (a.FamAutoria ? FamAutoria.APP + " · " : "") + (this._ctx && this._ctx.app ? this._ctx.app : "OrçaPRO"), autor: l });
if (f(OpFormato.nomeSeguro(i.nome) + OpFormato.EXT.familia, m)) d("\"" + i.nome + "\" exportada como " + OpFormato.EXT.familia + ". Quem receber importa em Famílias › Importar .opfam.", "ok");
},
exportarRevit: function (i) {
var j = a.FamiliaRevit ? FamiliaRevit.paraFonteRevit(i, { Familia: b(), sha256: OpFormato.sha256, app: this._ctx && this._ctx.app ? this._ctx.app : "OrçaPRO" }) : { ok: false, erros: ["o conversor não carregou"] };
if (!j.ok) { d("Não exportei para o Revit: " + j.erros[0], "erro"); return false; }
if (a.FamAutoria) { var k = FamAutoria.de(i); j.fonte.origem.criadaNo = k.app; j.fonte.origem.criador = k.criador; }
if (f(OpFormato.nomeSeguro(i.nome) + ".revit.json", JSON.stringify(j.fonte, null, 1)))
d("\"" + i.nome + "\" exportada na fonte do Revit (" + j.fonte.primitivas.length + " sólido(s), " + j.fonte.tipos.length + " tipo(s))" + (j.avisos.length ? ". " + j.avisos[0] : "") + ". O construtor RA gera o .rfa a partir dela.", "ok");
return true;
},
importarTexto: function (i) {
var j = OpFormato.lerFamilia(i, b().validar);
if (!j.ok) { d("Não importei: " + j.erros.join("; "), "erro"); return null; }
var k = a.FamiliaMalha ? FamiliaMalha.desembutir(j.familia) : j.familia, l = this.obter(k.id);
if (l && l._origem === "ra") { k.id = "fam-" + Date.now().toString(36); }
k._origem = "importada";
if (!this._salvar(k)) return null;
d("Família \"" + k.nome + "\" importada" + (j.meta && j.meta.autor ? " (de " + j.meta.autor + ")" : "") + "." + (j.avisos.length ? " " + j.avisos.join("; ") : ""), "ok");
this.render();
return k;
},
importarArquivo: function (i) {
var j = this, k = new FileReader();
k.onload = function () { j.importarTexto(String(k.result || "")); };
k.onerror = function () { d("Não consegui ler o arquivo.", "erro"); };
k.readAsText(i);
},
_salvar: function (i) {
if (!this._ctx || !this._ctx.salvar) { d("Sem onde guardar a família.", "erro"); return false; }
var j = false; try { j = !!this._ctx.salvar(i); } catch (k) { j = false; }
this._ixTarefa = null; this._ixOlhar = null;
if (!j) { d("Não consegui guardar a família (armazenamento cheio?).", "erro"); return false; }
this._sincronizarVisor();
return true;
},
_pedirExclusao: function (i) {
var j = this;
if (!(a.UI && UI.modal)) return;
UI.modal("Excluir \"" + i.nome + "\"?", "<p>A família sai da biblioteca deste aparelho (e da nuvem). O que já foi colocado no modelo fica com um marcador até você trocar ou apagar.</p>" +
"<p>Se ela tem forma 3D importada, o arquivo da forma é apagado de vez. <b>Não pode ser desfeito.</b></p>", [
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Excluir família", classe: "danger", onClick: function () { UI.fecharModal(); try { j._ctx.excluir(i.id); } catch (k) {} j._ixTarefa = null; j._ixOlhar = null; j._sincronizarVisor(); j.render(); d("Família excluída.", "ok"); } }
]);
},
editar: function (i, j) {
var k = JSON.parse(JSON.stringify(i));
if (!j) { k.id = "fam-" + Date.now().toString(36) + Math.floor(Math.random() * 1e4).toString(36); k.nome = i.nome + " (cópia)"; k._origem = "minha"; }
if (!k._origem) k._origem = "minha";
if (a.FamAutoria) { var l = this._ctx && this._ctx.autor; if (!j) FamAutoria.aoDuplicar(k, i, l); else if (!this.obter(k.id)) FamAutoria.carimbarNova(k, l); }
this._edit = { fam: k, tipoPrev: ((k.tipos || [])[0] || {}).id || "", novo: !j || !this.obter(k.id), base: i.id };
this._modo = "editor";
this.render();
if (!j) d("A família RA é a referência e não muda. Você está editando uma CÓPIA — salve para ela entrar na biblioteca.", "info");
},
_renderEditor: function () {
var i = this, j = this._edit, k = j.fam, l = b();
var m = '<div class="fe fe-ed"><div class="fe-topo"><button class="btn sm" data-fe="voltar">← Biblioteca</button>' +
'<button class="btn sm primary" data-fe="salvar">Salvar na biblioteca</button><button class="btn sm" data-fe="exportar-ed">Exportar .opfam</button>' +
'<button class="btn sm" data-fe="colocar-ed">Colocar no modelo</button></div>';
m += '<div class="fe-prev"><canvas class="fe-canvas" data-fe="canvas"></canvas><div class="fe-prev-l"><label>Tipo na prévia <select data-fe="tipoPrev">' +
(k.tipos || []).map(function (r) { return '<option value="' + c(r.id) + '"' + (r.id === j.tipoPrev ? " selected" : "") + ">" + c(r.nome) + "</option>"; }).join("") + '</select></label><span class="fe-dica">arraste para girar · roda dá zoom</span></div><div class="fe-msgs" data-fe="msgs"></div></div>';
m += '<details open class="fe-sec"><summary>Identidade</summary><div class="fe-grade2">' +
'<label>Nome<input data-fv="nome" value="' + c(k.nome) + '"></label>' +
'<label>Categoria<select data-fv="categoria">' + e(l.CATEGORIAS, k.categoria) + "</select></label>" +
'<label>Hospedagem<select data-fv="hospedagem"><option value="livre"' + (k.hospedagem !== "parede" ? " selected" : "") + '>Livre (colocar no piso)</option><option value="parede"' + (k.hospedagem === "parede" ? " selected" : "") + ">Em parede (abre vão)</option></select></label>" +
'<label class="fe-larga">Descrição<input data-fv="descricao" value="' + c(k.descricao || "") + '"></label></div>' +
(a.FamAutoria ? '<p class="fe-ajuda" data-fe="autoria">' + c(FamAutoria.texto(FamAutoria.de(k))) + "</p>" : "") + "</details>";
if (this._baseHidro(k)) m += '<details class="fe-sec"' + (j.props ? " open" : "") + ' data-fe="det-props"><summary data-fe="props">Propriedades <small>física, química, peso, custo e cor</small></summary><div class="hfp" data-fe="props-miolo"></div></details>';
m += '<details open class="fe-sec"><summary>Parâmetros <small>' + (k.parametros || []).length + '</small></summary><div class="fe-tab-env"><table class="fe-tab"><thead><tr><th>Nome</th><th>Tipo de dado</th><th>Escopo</th><th>Valor</th><th>Fórmula</th><th>Grupo</th><th></th></tr></thead><tbody>';
(k.parametros || []).forEach(function (r, s) {
m += '<tr data-pi="' + s + '"><td><input data-fp="nome" value="' + c(r.nome) + '"></td><td><select data-fp="tipoDado">' + e(l.TIPOS_DADO, r.tipoDado || "comprimento") + "</select></td>" +
'<td><select data-fp="escopo"><option value="tipo"' + (r.escopo !== "instancia" ? " selected" : "") + '>Tipo</option><option value="instancia"' + (r.escopo === "instancia" ? " selected" : "") + ">Instância</option></select></td>" +
'<td><input data-fp="valor" value="' + c(r.valor == null ? "" : r.valor) + '"' + (r.formula ? ' disabled title="Tem fórmula: o valor vem dela"' : "") + "></td>" +
'<td><input data-fp="formula" class="fe-form" placeholder="ex.: Largura*2" value="' + c(r.formula || "") + '"></td><td><input data-fp="grupo" value="' + c(r.grupo || "") + '"></td>' +
'<td><button class="btn sm ghost" data-fe="rm-param" title="Tirar o parâmetro">✕</button></td></tr>';
});
m += '</tbody></table></div><button class="btn sm" data-fe="add-param">+ Parâmetro</button><p class="fe-ajuda">Fórmula: + − * / ^ ( ), comparações, <b>se(cond; a; b)</b>, min, max, arred(x; casas), raiz, abs, sen/cos/tan (graus), pi(). Separe os argumentos com <b>;</b>. Use vírgula ou ponto nos números.</p></details>';
var n = (k.parametros || []).filter(function (r) { return r.escopo !== "instancia" && !r.formula && !r.somenteLeitura; });
m += '<details open class="fe-sec"><summary>Tipos <small>' + (k.tipos || []).length + '</small></summary><div class="fe-tab-env"><table class="fe-tab"><thead><tr><th>Tipo</th><th title="Código de composição do TIPO — vence o da família">Código</th>' + n.map(function (r) { return "<th>" + c(r.rotulo || r.nome) + "</th>"; }).join("") + "<th></th></tr></thead><tbody>";
(k.tipos || []).forEach(function (r, s) {
m += '<tr data-ti="' + s + '"><td><input data-ft="nome" value="' + c(r.nome) + '"></td><td><input data-ft="codigo" placeholder="' + c((k.quantitativo || {}).codigo || "") + '" value="' + c(r.codigo || "") + '" style="width:76px"></td>' + n.map(function (t) {
var u = r.valores && r.valores[t.nome] != null ? r.valores[t.nome] : "";
return '<td><input data-ft="v" data-pn="' + c(t.nome) + '" placeholder="' + c(t.valor == null ? "" : t.valor) + '" value="' + c(u) + '"></td>';
}).join("") + '<td><button class="btn sm ghost" data-fe="rm-tipo">✕</button></td></tr>';
});
m += '</tbody></table></div><button class="btn sm" data-fe="add-tipo">+ Tipo</button><p class="fe-ajuda">Célula vazia = vale o valor padrão do parâmetro. Código do tipo vazio = vale o código da família (Quantitativo).</p></details>';
if (k.geometria === "malha" && k.importada) {
var o = k.importada;
m += '<details open class="fe-sec"><summary>Geometria importada</summary><p class="fe-ajuda">' + (o.geometriaPendente ? "Geometria pendente: a família veio do .rfa sem a forma 3D (uma caixa marca o lugar). Converta pelo plugin OrçaPRO for Revit e arraste o .opfam: ele entra no lugar desta."
: "Malha de cada tipo (" + (o.triangulos || 0) + " triângulos), de " + c(o.categoriaNome || "") + ". Mudar um parâmetro de medida muda o valor e a quantidade; a forma 3D continua a do tipo importado.") + "</p></details>";
} else {
m += '<details open class="fe-sec"><summary>Geometria <small>' + (k.solidos || []).length + ' sólido(s)</small></summary>';
(k.solidos || []).forEach(function (r, s) {
var t = [["x", "X"], ["y", "Y (base)"], ["z", "Z"]];
if (r.forma === "caixa") t = t.concat([["dx", "Largura (X)"], ["dy", "Altura (Y)"], ["dz", "Profund. (Z)"], ["rot", "Giro (°)"]]);
else if (r.forma === "cilindro") t = t.concat([["raio", "Raio"], ["altura", "Comprimento"]]);
else if (r.forma === "revolucao") t = t.concat([["ex", "Escala oval X"], ["ez", "Escala oval Z"], ["rot", "Giro (°)"]]);
else t = t.concat([["altura", "Espessura / altura"], ["rot", "Giro (°)"]]);
m += '<div class="fe-sol" data-si="' + s + '"><div class="fe-sol-cab"><input data-fs="nome" value="' + c(r.nome || "") + '" placeholder="nome"><select data-fs="forma">' + e(l.FORMAS, r.forma) + "</select>" +
(r.forma === "cilindro" || r.forma === "revolucao" ? '<select data-fs="eixo"><option value="y"' + (r.eixo !== "x" && r.eixo !== "z" ? " selected" : "") + '>em pé (Y)</option><option value="x"' + (r.eixo === "x" ? " selected" : "") + '>deitado em X</option><option value="z"' + (r.eixo === "z" ? " selected" : "") + ">deitado em Z</option></select>" : "") +
(r.forma === "extrusao" ? '<select data-fs="plano"><option value="planta"' + (r.plano !== "frente" ? " selected" : "") + '>contorno em planta</option><option value="frente"' + (r.plano === "frente" ? " selected" : "") + ">contorno de frente</option></select>" : "") +
'<button class="btn sm ghost" data-fe="rm-sol">✕</button></div><div class="fe-grade4">' +
t.map(function (u) { return '<label>' + u[1] + '<input class="fe-form" data-fs="' + u[0] + '" value="' + c(r[u[0]] == null ? "" : r[u[0]]) + '"></label>'; }).join("") +
'<label>Material<input data-fs="material" value="' + c(r.material || "") + '" placeholder="nome ou parâmetro"></label><label>Visível se<input class="fe-form" data-fs="visivel" value="' + c(r.visivel || "") + '" placeholder="sempre"></label></div>' +
(r.forma === "revolucao" ? '<label class="fe-larga">Perfil da revolução (um ponto por linha: raio ; altura — aceita fórmula; gira em volta do eixo)<textarea data-fs="perfil" rows="4">' + c((r.perfil || []).map(function (u) { return u[0] + " ; " + u[1]; }).join("\n")) + "</textarea></label>" +
'<label>Segmentos do giro<input data-fs="segmentos" value="' + c(r.segmentos == null ? "" : r.segmentos) + '" placeholder="padrão"></label><label>Fechar perfil<select data-fs="fechar"><option value=""' + (r.fechar !== "perfil" ? " selected" : "") + '>tampa no eixo</option><option value="perfil"' + (r.fechar === "perfil" ? " selected" : "") + ">anel oco (fecha sobre si)</option></select></label>" : "") +
(r.forma === "extrusao" ? '<label class="fe-larga">Contorno (um ponto por linha: x ; z — aceita fórmula)<textarea data-fs="contorno" rows="4">' + c((r.contorno || []).map(function (u) { return u[0] + " ; " + u[1]; }).join("\n")) + "</textarea></label>" : "") + "</div>";
});
m += '<div class="fe-topo"><button class="btn sm" data-fe="add-caixa">+ Caixa</button><button class="btn sm" data-fe="add-cil">+ Cilindro</button><button class="btn sm" data-fe="add-ext">+ Extrusão</button><button class="btn sm" data-fe="add-rev">+ Revolução</button></div>' +
'<p class="fe-ajuda">Sistema da família: origem no piso; X ao longo da parede, Y para cima, Z para fora. Caixa: X, Y, Z = centro da base. Todo campo aceita número ou fórmula com os parâmetros.</p></details>';
}
if (k.hospedagem === "parede" && k.geometria !== "malha") {
var p = k.abertura || {};
m += '<details open class="fe-sec"><summary>Vão na parede</summary><div class="fe-grade4"><label>Largura<input class="fe-form" data-fa="largura" value="' + c(p.largura || "") + '"></label><label>Altura<input class="fe-form" data-fa="altura" value="' + c(p.altura || "") + '"></label><label>Peitoril<input class="fe-form" data-fa="peitoril" value="' + c(p.peitoril || "0") + '"></label></div><p class="fe-ajuda">O vão é aberto na parede onde a família é colocada e descontado do quantitativo da parede.</p></details>';
}
var q = k.quantitativo || {};
m += '<details open class="fe-sec"><summary>Quantitativo e orçamento</summary><div class="fe-grade4"><label>Unidade<select data-fq="unidade">' + e(l.UNIDADES_QTO, q.unidade || "un") + '</select></label>' +
'<label>Quantidade<input class="fe-form" data-fq="quantidade" value="' + c(q.quantidade || "1") + '"></label><label>Código (SINAPI/próprio)<input data-fq="codigo" value="' + c(q.codigo || "") + '"></label><label>Fonte<input data-fq="fonte" value="' + c(q.fonte || "") + '"></label>' +
'<label class="fe-larga">Descrição no orçamento<input data-fq="descricao" value="' + c(q.descricao || "") + '"></label></div>' +
'<div class="fe-tab-env"><table class="fe-tab"><thead><tr><th>Serviço (id)</th><th>Descrição</th><th>Unidade</th><th>Quantidade</th><th>Código</th><th></th></tr></thead><tbody>' +
(k.servicos || []).map(function (r, s) {
return '<tr data-svi="' + s + '"><td><input data-fsv="id" value="' + c(r.id) + '" style="width:80px"></td><td><input data-fsv="descricao" value="' + c(r.descricao || "") + '"></td><td><select data-fsv="unidade">' + e(l.UNIDADES_QTO, r.unidade || "m2") + '</select></td>' +
'<td><input class="fe-form" data-fsv="quantidade" value="' + c(r.quantidade || "") + '"></td><td><input data-fsv="codigo" value="' + c(r.codigo || "") + '" style="width:76px"></td><td><button class="btn sm ghost" data-fe="rm-serv">✕</button></td></tr>';
}).join("") + '</tbody></table></div><button class="btn sm" data-fe="add-serv">+ Serviço</button>' +
'<p class="fe-ajuda">A família leva o código, nunca o preço: o preço vem da base do orçamento. Serviço sem código não entra; a peça colocada pode escolher a composição dele em Propriedades › Orçamento.</p></details></div>';
this._el.innerHTML = m;
this._ligarEditor();
this._validarPrevia();
},
_baseHidro: function (i) {
var j = a.HidFamilias; if (!j || !j.todas || !a.HidFichaPecaUI) return "";
if (j.porId(i.id)) return i.id;
if (this._edit && j.porId(this._edit.base)) return this._edit.base;
var k = {}, l = "", m = 0; (i.tipos || []).forEach(function (n) { k[n.id] = 1; });
j.todas().forEach(function (n) { var o = (n.tipos || []).filter(function (p) { return k[p.id]; }).length; if (o > m) { m = o; l = n.id; } });
return m > 1 || (m && (i.tipos || []).length === 1) ? l : "";
},
_mostrarProps: function () {
var i = this._edit, j = i && i.fam, k = this._el && this._el.querySelector("[data-fe=props-miolo]"); if (!k || !j) return;
var l = this._baseHidro(j), m = i.tipoPrev, n = (j.tipos || []).filter(function (q) { return q.id === m; })[0] || {}, o = a.HidPecas, p = this;
HidFichaPecaUI.propriedades(k, { classe: "familia", famId: l, tipoId: m, ficha: o ? o.familia(l) : null, valores: n.valores || {}, obj: {} }, function () { return p._edit === i && i.tipoPrev === m; });
},
_ligarEditor: function () {
var i = this, j = this._el, k = this._edit.fam;
if (this._edit.props) this._mostrarProps();
j.onclick = function (m) {
var n = m.target.closest ? m.target.closest("[data-fe]") : null; if (!n) return;
var o = n.getAttribute("data-fe");
if (o === "voltar") { i._modo = "biblioteca"; i._edit = null; i.render(); return; }
if (o === "props") { i._edit.props = !n.parentNode.open; if (i._edit.props) i._mostrarProps(); return; }
if (o === "salvar") return i._salvarEditor();
if (o === "exportar-ed") { var p = b().validar(k); if (!p.ok) { d("Corrija antes de exportar: " + p.erros[0], "erro"); return; } i.exportar(k); return; }
if (o === "colocar-ed") { if (i._salvarEditor(true)) i.colocar(k, i._edit.tipoPrev); return; }
if (o === "add-param") { var q = 1; while ((k.parametros || []).some(function (s) { return s.nome === "Param" + q; })) q++; (k.parametros = k.parametros || []).push({ nome: "Param" + q, tipoDado: "comprimento", escopo: "tipo", valor: 0.1, grupo: "Dimensões" }); }
else if (o === "rm-param") { k.parametros.splice(+n.closest("tr").getAttribute("data-pi"), 1); }
else if (o === "add-tipo") { (k.tipos = k.tipos || []).push({ id: "t" + Date.now().toString(36), nome: "Tipo " + ((k.tipos || []).length + 1), valores: {} }); }
else if (o === "rm-tipo") { if ((k.tipos || []).length <= 1) { d("A família precisa de pelo menos um tipo.", "aviso"); return; } k.tipos.splice(+n.closest("tr").getAttribute("data-ti"), 1); }
else if (o === "add-caixa") (k.solidos = k.solidos || []).push({ id: "s" + Date.now().toString(36), nome: "Caixa", forma: "caixa", x: "0", y: "0", z: "0", dx: "0.5", dy: "0.5", dz: "0.5", material: "Concreto" });
else if (o === "add-cil") (k.solidos = k.solidos || []).push({ id: "s" + Date.now().toString(36), nome: "Cilindro", forma: "cilindro", eixo: "y", x: "0", y: "0", z: "0", raio: "0.1", altura: "1", material: "Metal" });
else if (o === "add-ext") (k.solidos = k.solidos || []).push({ id: "s" + Date.now().toString(36), nome: "Extrusão", forma: "extrusao", plano: "planta", x: "0", y: "0", z: "0", altura: "0.1", contorno: [["0", "0"], ["1", "0"], ["1", "1"], ["0", "1"]], material: "Concreto" });
else if (o === "add-rev") (k.solidos = k.solidos || []).push({ id: "s" + Date.now().toString(36), nome: "Revolução", forma: "revolucao", eixo: "y", x: "0", y: "0", z: "0", perfil: [["0.1", "0"], ["0.1", "0.5"]], ex: "1", ez: "1", material: "Metal" });
else if (o === "rm-sol") { k.solidos.splice(+n.closest(".fe-sol").getAttribute("data-si"), 1); }
else if (o === "add-serv") { var r = 1; while ((k.servicos || []).some(function (s) { return s.id === "servico" + r; })) r++; (k.servicos = k.servicos || []).push({ id: "servico" + r, descricao: "Serviço " + r, unidade: (k.quantitativo || {}).unidade || "un", quantidade: (k.quantitativo || {}).quantidade || "1", codigo: "" }); }
else if (o === "rm-serv") { k.servicos.splice(+n.closest("tr").getAttribute("data-svi"), 1); if (!k.servicos.length) delete k.servicos; }
else return;
i._renderEditor();
};
function l(m, n) {
var o;
if (m.hasAttribute("data-fv")) { k[m.getAttribute("data-fv")] = m.value; if (m.getAttribute("data-fv") === "hospedagem") { if (m.value === "parede" && !k.abertura) k.abertura = { largura: "Largura", altura: "Altura", peitoril: "0" }; n = true; } }
else if (m.hasAttribute("data-fp")) {
o = m.closest("tr"); var p = k.parametros[+o.getAttribute("data-pi")], q = m.getAttribute("data-fp");
if (q === "nome") { var r = p.nome; p.nome = m.value.trim(); (k.tipos || []).forEach(function (y) { if (y.valores && r in y.valores) { y.valores[p.nome] = y.valores[r]; delete y.valores[r]; } }); n = true; }
else if (q === "formula") { if (m.value.trim()) p.formula = m.value.trim(); else delete p.formula; n = true; }
else if (q === "valor") p.valor = m.value;
else { p[q] = m.value; n = n || q === "escopo"; }
} else if (m.hasAttribute("data-ft")) {
o = m.closest("tr"); var s = k.tipos[+o.getAttribute("data-ti")];
if (m.getAttribute("data-ft") === "nome") s.nome = m.value;
else if (m.getAttribute("data-ft") === "codigo") { if (m.value.trim()) s.codigo = m.value.trim(); else delete s.codigo; }
else { s.valores = s.valores || {}; var t = m.getAttribute("data-pn"); if (m.value === "") delete s.valores[t]; else s.valores[t] = m.value; }
if (m.getAttribute("data-ft") === "nome") n = true;
} else if (m.hasAttribute("data-fs")) {
var u = k.solidos[+m.closest(".fe-sol").getAttribute("data-si")], v = m.getAttribute("data-fs");
if (v === "contorno") u.contorno = m.value.split(/\n+/).map(function (y) { return y.split(";").map(function (z) { return z.trim(); }); }).filter(function (y) { return y.length >= 2 && y[0] !== ""; }).map(function (y) { return [y[0], y[1]]; });
else if (v === "perfil") u.perfil = m.value.split(/\n+/).map(function (y) { return y.split(";").map(function (z) { return z.trim(); }); }).filter(function (y) { return y.length >= 2 && y[0] !== "" && y[1] !== ""; }).map(function (y) { return [y[0], y[1]]; });
else if (v === "segmentos") { var w = parseFloat(String(m.value).replace(",", ".")); if (m.value === "") delete u.segmentos; else u.segmentos = isFinite(w) ? w : m.value; }
else if (m.value === "" && (v === "visivel" || v === "rot" || v === "fechar")) delete u[v];
else u[v] = m.value;
if (v === "forma" || v === "plano" || v === "eixo" || v === "fechar") n = true;
} else if (m.hasAttribute("data-fa")) { k.abertura = k.abertura || {}; k.abertura[m.getAttribute("data-fa")] = m.value; }
else if (m.hasAttribute("data-fq")) { k.quantitativo = k.quantitativo || {}; k.quantitativo[m.getAttribute("data-fq")] = m.value; }
else if (m.hasAttribute("data-fsv")) { var x = k.servicos[+m.closest("tr").getAttribute("data-svi")]; x[m.getAttribute("data-fsv")] = m.getAttribute("data-fsv") === "codigo" ? m.value.trim() : m.value; }
else if (m.getAttribute("data-fe") === "tipoPrev") { i._edit.tipoPrev = m.value; if (i._edit.props) i._mostrarProps(); }
if (n) i._renderEditor(); else i._validarPrevia();
}
j.onchange = function (m) { if (m.target && m.target.getAttribute) l(m.target, false); };
j.oninput = function (m) {
var n = m.target; if (!n || !n.classList || !(n.classList.contains("fe-form"))) return;
clearTimeout(i._tIn); i._tIn = setTimeout(function () { l(n, false); }, 350);
};
},
_validarPrevia: function () {
var i = this._edit.fam, j = b().validar(i), k = j.ok ? b().avaliar(i, this._edit.tipoPrev, {}) : null;
var l = this._el.querySelector('[data-fe="msgs"]');
if (l) {
var m = j.erros.concat(k && !k.ok ? k.erros : []);
l.innerHTML = m.length ? '<div class="fe-erro">' + m.map(c).join("<br>") + "</div>"
: '<div class="fe-ok">Família válida' + (k ? " · " + k.solidos.length + " sólido(s)" + (k.abertura ? " · vão " + k.abertura.largura.toFixed(2).replace(".", ",") + " × " + k.abertura.altura.toFixed(2).replace(".", ",") : "") + " · quantidade " + String(Math.round(k.quantitativo.quantidade * 1000) / 1000).replace(".", ",") + " " + c(k.quantitativo.unidade) : "") + "</div>" +
(j.avisos.length ? '<div class="fe-aviso">' + j.avisos.map(c).join("<br>") + "</div>" : "");
}
var n = this._el.querySelector('[data-fe="canvas"]');
if (n && k && a.BIM && BIM.familiaPreview) { try { BIM.familiaPreview(n, k); } catch (o) {} }
return j.ok;
},
_salvarEditor: function (i) {
var j = this._edit.fam, k = b().validar(j);
if (!k.ok) { d("A família tem problemas: " + k.erros[0], "erro"); return false; }
if (!this._salvar(j)) return false;
this._edit.novo = false;
if (!i) d("\"" + j.nome + "\" salva na biblioteca.", "ok");
return true;
}
};
a.FamiliaUI = h;
if (typeof module !== "undefined" && module.exports) module.exports = h;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
