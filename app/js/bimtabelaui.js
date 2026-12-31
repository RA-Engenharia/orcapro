/*RA:8664dbb3cc4a8ce53108f0bd1cc76d28:2879abff3865347c6525261f41e41a64*/
(function (a) {
"use strict";
function b(m) { return Array.isArray(m) ? m : []; }
function c(m) { return m == null ? "" : String(m); }
function d(m) { return m == null ? m : JSON.parse(JSON.stringify(m)); }
function e(m) { return String(m == null ? "" : m).replace(/[&<>"']/g, function (n) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[n]; }); }
function f(m, n) {
if (a[m]) return a[m];
if (typeof require === "function") { try { return require(n); } catch (o) {} }
return null;
}
function g() { return f("BimTabela", "./bimtabela.js"); }
function h() { return f("BimParam", "./bimparam.js"); }
function i(m) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(m); } catch (n) {} }
function j(m, n) { try { if (a.UI && a.UI.toast) a.UI.toast(m, n || "info"); } catch (o) {} }
var k = "d2t-";
var l = {
PREFIXO: k,
htmlTabela: function (m, n) {
var o = b(m && m.colunas).filter(function (s) { return !s.oculto; });
if (!o.length) return "";
var p = {}; b(n).forEach(function (s) { p[String(s)] = 1; });
var q = '<table class="tbl p5t-tbl" data-p5t-tabela="' + e(m.tabela && m.tabela.id) + '"><thead><tr>';
o.forEach(function (s) { q += '<th class="p5t-' + s.alinhar + '" data-p5t-col="' + e(s.id) + '" scope="col">' + e(s.titulo) + (s.un ? ' <span class="p5t-un">(' + e(s.un) + ")</span>" : "") + "</th>"; });
q += "</tr></thead><tbody>";
function r(s, t) {
var u = '<tr class="' + t + '" data-p5t-nivel="' + (s.nivel || 0) + '">';
o.forEach(function (v, w) {
var x = s.textos ? s.textos[v.id] : "";
if (w === 0 && !x) u += '<td class="p5t-esquerda p5t-tit">' + e(s.titulo) + "</td>";
else u += '<td class="p5t-' + v.alinhar + '">' + (w === 0 ? '<span class="p5t-tit">' + e(s.titulo) + "</span> " : "") + e(x || "") + "</td>";
});
return u + "</tr>";
}
b(m.linhas).forEach(function (s) {
if (s.tipo === "cabecalho") { q += '<tr class="p5t-cab" data-p5t-nivel="' + s.nivel + '"><td colspan="' + o.length + '">' + e(s.titulo) + "</td></tr>"; return; }
if (s.tipo === "rodape") { q += r(s, "p5t-rod"); return; }
var t = s.ids.length && s.ids.every(function (u) { return p[u]; });
q += '<tr class="p5t-item' + (t ? " p5t-sel" : "") + '" tabindex="0" data-p5t-ids="' + e(s.ids.join(",")) + '"' + (s.n > 1 ? ' data-p5t-n="' + s.n + '"' : "") + (t ? ' aria-selected="true"' : "") + ">";
o.forEach(function (u) { q += '<td class="p5t-' + u.alinhar + '">' + e(s.textos[u.id] || "") + "</td>"; });
q += "</tr>";
});
if (m.totalGeral) q += r(m.totalGeral, "p5t-total");
return q + "</tbody></table>";
},
ramo: function (m, n) {
var o = {}; b(n).forEach(function (p) { o[String(p)] = 1; });
return b(m).map(function (p) {
return { id: "p5t:" + p.id, rotulo: p.nome, icone: p.tipo === "material" ? "insumo" : "tabela", tabId: p.id, selecionado: !!o[p.id] };
}).concat([{ id: "p5t:nova", rotulo: "+ Nova tabela/quantidades", icone: "tabela", nova: true }]);
},
opRenomear: function (m, n, o) {
var p = d(n); p.nome = c(o).trim();
return g().opTabela(m, p, n.id);
},
opCampo: function (m, n, o, p) {
var q = d(n); q[o] = p;
return g().opTabela(m, q, n.id);
},
opDuplicar: function (m, n) {
var o = {}; b(m && m.tabelas).forEach(function (s) { o[c(s.nome).toLowerCase()] = 1; });
var p = 2, q = n.nome + " (" + p + ")";
while (o[q.toLowerCase()]) q = n.nome + " (" + (++p) + ")";
var r = d(n); delete r.id; r.nome = q;
return g().opTabela(m, r, null);
},
_G: null, _cache: {}, _sel: {}, _tAg: 0, _assArv: "",
ativo: function () { try { return !!(a.BimPrevia && a.BimPrevia.modelador() && g() && h() && a.BIM && a.BIM.editarEstado); } catch (m) { return false; } },
estado: function () { var m = a.BIM, n = m && m.editarEstado ? m.editarEstado() : null; return n ? n.estado : null; },
tabelas: function () { return b((this.estado() || {}).tabelas); },
tabela: function (m) { var n = String(m); return this.tabelas().filter(function (o) { return o.id === n; })[0] || null; },
contexto: function () {
var m = this.estado(); if (!m) return null;
try { var n = a.BimPropsUI, o = n && n.contextoTela ? n.contextoTela() : null; if (o && o.res) return { res: o.res, estado: m, deps: o.deps }; } catch (q) {}
var p = h(); return { res: p ? p.resolver(m, {}) : { pecas: [] }, estado: m, deps: {} };
},
gerar: function (m) {
var n = this.tabela(m), o = this.contexto();
return n && o ? g().gerar(n, o) : null;
},
_op: function (m) { var n = a.BIM; if (!n || !n.b2Op) return false; return n.b2Op(m) !== false; },
registrar: function (m, n) {
this._G = n || this._G;
if (!this.ativo() || !a.BimRibbon) return false;
var o = this;
a.BimRibbon.acrescentar("vista", "Vista", "Criar", [
{ id: "tabela-quantidades", rotulo: "Tabela/\nQuantidades", icone: "tabela", grande: true, dica: "Tabela/Quantidades: escolha a categoria (paredes, portas, ambientes…), os campos (Tipo, Comprimento, Área, Volume…), filtro, classificar/agrupar e totais. Os números são os das Propriedades. Abre numa aba e exporta .xlsx formatado." },
{ id: "levantamento-material", rotulo: "Levantamento\nde material", icone: "insumo", grande: true, dica: "Levantamento de material: uma linha por camada (parede pelas camadas do tipo; laje, forro, pilar e viga pelo material), com Material: Nome, Área e Volume." }
]);
m["tabela-quantidades"] = function () { o.novaTabela("quantidades"); return true; };
m["levantamento-material"] = function () { o.novaTabela("material"); return true; };
return true;
},
ramoNavegador: function () {
if (!this.ativo()) return [];
var m = this, n = Object.keys(this._cache).map(function (o) { return o.slice(k.length); });
return this.ramo(this.tabelas(), n).map(function (o) {
o.fn = o.nova ? function () { m.novaTabela("quantidades"); } : function () { m.abrir(o.tabId); };
return o;
});
},
_arvore: function () {
var m = JSON.stringify(this.tabelas().map(function (n) { return [n.id, n.nome, n.tipo]; }));
if (m === this._assArv) return;
this._assArv = m;
try { if (this._G && this._G._nivArvore) this._G._nivArvore(); } catch (n) {}
},
novaTabela: function (m) {
var n = this, o = h(), p = g(); if (!o || !p || !a.UI || !a.UI.modal) return false;
var q = Object.keys(o.REGISTRO).filter(function (v) { return m === "material" ? !!p.CATS_MATERIAL[v] : true; });
var r = '<div class="p5t-form" data-p5t="nova">' +
'<label>Categoria <select data-p5t-nova="categoria">' + q.map(function (v) { return '<option value="' + v + '"' + (v === "parede" ? " selected" : "") + ">" + e(o.REGISTRO[v].nome) + "</option>"; }).join("") + "</select></label>" +
'<label>Nome <input type="text" maxlength="80" data-p5t-nova="nome" value="' + e(p.modelo("parede", m).nome) + '"></label>' +
'<p class="muted">' + (m === "material" ? "Uma linha por camada de material de cada peça." : "Uma linha por peça; os campos vêm prontos e se ajustam em Editar.") + "</p></div>";
a.UI.modal(m === "material" ? "Novo levantamento de material" : "Nova tabela/quantidades", r, [
{ texto: "Cancelar", classe: "ghost", onClick: function () { a.UI.fecharModal(); } },
{ texto: "Criar", classe: "primary", onClick: function () {
var v = document.querySelector('[data-p5t-nova="categoria"]').value, w = document.querySelector('[data-p5t-nova="nome"]').value;
var x = p.modelo(v, m); x.nome = c(w).trim() || x.nome;
var y = p.opTabela(n.estado(), x, null);
if (!y.ok) { j(y.motivo, "erro"); return; }
a.UI.fecharModal();
if (!n._op(y.op)) { j("Não consegui criar a tabela (o modelador está aberto?).", "erro"); return; }
n._arvore();
n.abrir(y.op.id);
n.editor(y.op.id, "campos");
} }
]);
var s = document.querySelector('[data-p5t-nova="categoria"]'), t = document.querySelector('[data-p5t-nova="nome"]'), u = false;
if (t) t.addEventListener("input", function () { u = true; });
if (s) s.addEventListener("change", function () { if (!u && t) t.value = p.modelo(s.value, m).nome; });
return true;
},
abrir: function (m) {
var n = this.tabela(m), o = this._G; if (!n || !o || !o._d2Abrir) return null;
return o._d2Abrir(k + n.id, n.nome);
},
montar: function (m, n) {
if (!m) return false;
var o = this._cache[n] || (this._cache[n] = {});
o.tela = m;
var p = m.querySelector(".p5t-tela");
if (!p) { p = document.createElement("div"); p.className = "p5t-tela"; m.appendChild(p); }
o.el = p;
this._ligar(p, n);
this.render(n);
return true;
},
desmontar: function (m) { delete this._cache[m]; },
render: function (m) {
var n = this._cache[m]; if (!n || !n.el) return false;
var o = a.Modulo, p = String(m).slice(k.length), q = this.tabela(p);
if (!q) {
n.el.innerHTML = o ? o.vazio({ icone: "tabela", titulo: "Esta tabela não existe mais", texto: "Ela foi excluída (Ctrl+Z traz de volta)." }) : "<p>Esta tabela não existe mais.</p>";
return false;
}
var r = this.gerar(p), s = g();
n.saida = r;
var t = (s.TIPOS[q.tipo] || "Tabela") + " · " + s.nomeCategoria(q.categoria) + " · " + r.contagem + (r.contagem === 1 ? " elemento" : " elementos");
var u = function (A, B, C, D) { return '<button type="button" class="btn' + (C ? " " + C : "") + '" data-p5t-acao="' + A + '"' + (D ? ' title="' + e(D) + '"' : "") + ">" + e(B) + "</button>"; };
var v = [u("editar", "Editar…", "", "Campos, filtro, classificar/agrupar, formatação e fase (as Propriedades da tabela)"),
u("xlsx", "Exportar .xlsx", "", "Planilha formatada, com os mesmos números da tela"),
u("modelo", "Mostrar no modelo", "", "Seleciona as peças da linha marcada no 3D e enquadra"),
u("duplicar", "Duplicar"), u("excluir", "Excluir tabela")];
var w = o ? o.cab({ icone: "tabela", titulo: q.nome, sub: t, acoes: v }) : "<h1>" + e(q.nome) + "</h1>";
if (r.avisos.length) w += o ? o.aviso({ tom: "alerta", titulo: "Atenção", texto: r.avisos.join(" · ") }) : "";
if (!r.contagem) w += o ? o.vazio({ icone: "tabela", titulo: "Nenhuma peça nesta tabela", texto: r.tabela && r.tabela.filtros.length ? "O filtro tirou todas as peças." : "Ainda não há " + s.nomeCategoria(q.categoria).toLowerCase() + " no modelo.", acaoHtml: u("editar", "Editar tabela", "primary") }) : "";
else w += o ? o.secao({ classe: "p5t-sec", corpoHtml: '<div class="p5t-rolagem">' + this.htmlTabela(r, this._sel[m]) + "</div>" }) : this.htmlTabela(r, this._sel[m]);
var x = n.el.querySelector(".p5t-rolagem"), y = x ? x.scrollTop : 0;
n.el.innerHTML = '<div class="p5t" data-p5t="' + e(q.id) + '">' + w + "</div>";
var z = n.el.querySelector(".p5t-rolagem"); if (z) z.scrollTop = y;
return true;
},
_ligar: function (m, n) {
if (m._p5tLigado) return; m._p5tLigado = true;
var o = this;
m.addEventListener("click", function (p) {
var q = p.target && p.target.closest ? p.target.closest("[data-p5t-acao]") : null;
if (q) { o.acao(n, q.getAttribute("data-p5t-acao")); return; }
var r = p.target && p.target.closest ? p.target.closest("tr[data-p5t-ids]") : null;
if (r) o.selecionarLinha(n, r.getAttribute("data-p5t-ids").split(","));
});
m.addEventListener("dblclick", function (p) {
var q = p.target && p.target.closest ? p.target.closest("tr[data-p5t-ids]") : null;
if (q) o.mostrarNoModelo(q.getAttribute("data-p5t-ids").split(","));
});
m.addEventListener("keydown", function (p) {
var q = p.target && p.target.closest ? p.target.closest("tr[data-p5t-ids]") : null;
if (!q) return;
if (p.key === "Enter") { p.preventDefault(); o.selecionarLinha(n, q.getAttribute("data-p5t-ids").split(",")); }
if (p.key === "ArrowDown" || p.key === "ArrowUp") {
p.preventDefault();
var r = Array.prototype.slice.call(m.querySelectorAll("tr[data-p5t-ids]")), s = r.indexOf(q) + (p.key === "ArrowDown" ? 1 : -1);
if (r[s]) r[s].focus();
}
});
},
acao: function (m, n) {
var o = String(m).slice(k.length), p = this.tabela(o), q = this; if (!p) return false;
if (n === "editar") return this.editor(o, "campos");
if (n === "xlsx") return this.exportar(o);
if (n === "modelo") { var r = this._sel[m]; if (!r || !r.length) { i("Clique numa linha da tabela primeiro."); return false; } return this.mostrarNoModelo(r); }
if (n === "duplicar") { var s = this.opDuplicar(this.estado(), p); if (!s.ok) { j(s.motivo, "erro"); return false; } if (this._op(s.op)) { this._arvore(); this.abrir(s.op.id); } return true; }
if (n === "excluir") {
if (this._op({ op: "tabelaApagar", id: p.id })) {
try { if (this._G && this._G._bimVxFechar) this._G._bimVxFechar(m); } catch (t) {}
this._arvore();
i("Tabela \"" + p.nome + "\" excluída. Ctrl+Z traz de volta.");
}
return true;
}
return false;
},
selecionarLinha: function (m, n) {
n = b(n).filter(Boolean); if (!n.length) return false;
this._sel[m] = n;
var o = this._cache[m];
if (o && o.el) Array.prototype.forEach.call(o.el.querySelectorAll("tr[data-p5t-ids]"), function (r) {
var s = r.getAttribute("data-p5t-ids") === n.join(",");
r.classList.toggle("p5t-sel", s); if (s) r.setAttribute("aria-selected", "true"); else r.removeAttribute("aria-selected");
});
var p = a.BIM, q = false;
try { q = !!(p && p._selecionarUid && p._selecionarUid("edit:" + n[0])); } catch (r) { q = false; }
i(q ? (n.length > 1 ? n.length + " peças nesta linha; a primeira está selecionada. Duplo clique mostra todas no 3D." : "Peça selecionada no modelo. As propriedades estão em Propriedades; duplo clique mostra no 3D.")
: "Esta peça não está no 3D aberto.");
return q;
},
mostrarNoModelo: function (m) {
var n = this._G, o = a.BIM;
try { if (n && n._bimVxAtivar) n._bimVxAtivar("3d"); } catch (p) {}
try { if (o && o._selecionarUid) o._selecionarUid("edit:" + m[0]); } catch (p) {}
try { if (o && o.enquadrarUids) o.enquadrarUids(m.map(function (p) { return "edit:" + p; })); } catch (p) {}
return true;
},
aoMudarModelo: function () {
var m = this;
if (this._tAg) clearTimeout(this._tAg);
this._tAg = setTimeout(function () {
m._tAg = 0;
Object.keys(m._cache).forEach(function (p) { try { m.render(p); } catch (q) {} });
try { m._arvore(); } catch (p) {}
try { var n = m._G, o = n && n._bimVxEst ? n._bimVxEst().ativa : null; if (o && o.indexOf(k) === 0 && a.BimShell) a.BimShell.repintarVista(); } catch (p) {}
}, 120);
},
propsVista: function (m) {
var n = this, o = String(m).slice(k.length), p = this.tabela(o), q = g(), r = h();
if (!p || !q) return null;
function s(t, u, v) { return { id: t, rotulo: u, tipo: "botao", rotuloBotao: "Editar…", fn: function () { n.editor(o, v); } }; }
return {
daVista: true, semEditarTipo: true, titulo: "Tabela: " + p.nome, icone: "tabela",
secoes: [
{ nome: "Dados de identidade", params: [
{ id: "nome", rotulo: "Nome da vista", tipo: "texto", valor: p.nome },
{ id: "categoria", rotulo: "Categoria", leitura: true, valor: q.nomeCategoria(p.categoria) } ] },
{ nome: "Fases", params: [
{ id: "fase", rotulo: "Fase", tipo: "lista", valor: p.fase, opcoes: (r ? r.FASES : []).map(function (t) { return { id: t, rotulo: t }; }) },
{ id: "filtroFase", rotulo: "Filtro da fase", tipo: "lista", valor: p.filtroFase, opcoes: Object.keys(q.FILTROS_FASE).map(function (t) { return { id: t, rotulo: q.FILTROS_FASE[t] }; }) } ] },
{ nome: "Outros", params: [
s("campos", "Campos", "campos"), s("filtro", "Filtro", "filtro"), s("ordenar", "Classificar/Agrupar", "ordenar"),
s("formato", "Formatação", "formato"), s("aparencia", "Aparência", "aparencia"),
{ id: "xlsx", rotulo: "Exportar", tipo: "botao", rotuloBotao: "Planilha .xlsx", fn: function () { n.exportar(o); } } ] }
],
onMudar: function (t, u) {
var v = n.estado(), w = null;
if (t === "nome") w = n.opRenomear(v, p, u);
else if (t === "fase" || t === "filtroFase") w = n.opCampo(v, p, t, u);
if (w && !w.ok) j(w.motivo, "erro");
else if (w && n._op(w.op)) { n._arvore(); if (t === "nome") n._renomearAba(m, c(u).trim()); }
return n.propsVista(m);
}
};
},
_renomearAba: function (m, n) {
try {
var o = this._G, p = o && o._bimVxAchar ? o._bimVxAchar(m) : null;
if (p) { p.nome = n; var q = o._bimVxTela(m); if (q) { var r = q.querySelector(".bim-tela-rot"); if (r) r.textContent = n; } o._bimVxDocs(); }
} catch (s) {}
},
exportar: function (m) {
var n = this.gerar(m), o = g(), p = a.ExcelOrc || a.Excel;
if (!n || !n.tabela) { j("Tabela não encontrada.", "erro"); return false; }
if (!p || !p.ensureExcelJS) { j("O gerador de Excel não carregou.", "erro"); return false; }
p.ensureExcelJS(function () {
try {
var q = o.construirXlsx(a.ExcelJS, n, {});
q.xlsx.writeBuffer().then(function (r) {
var s = new Blob([r], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
var t = URL.createObjectURL(s), u = document.createElement("a");
u.href = t; u.download = o.nomeArquivo(n.tabela.nome) + ".xlsx"; document.body.appendChild(u); u.click(); u.remove();
setTimeout(function () { URL.revokeObjectURL(t); }, 4000);
i("\"" + n.tabela.nome + ".xlsx\" baixada: " + n.contagem + " elementos, os mesmos números da tela.");
}).catch(function (r) { j("Não consegui gerar a planilha: " + (r && r.message), "erro"); });
} catch (r) { j("Não consegui gerar a planilha: " + (r && r.message), "erro"); }
});
return true;
},
ABAS: [["campos", "Campos"], ["filtro", "Filtro"], ["ordenar", "Classificar/Agrupar"], ["formato", "Formatação"], ["aparencia", "Aparência"]],
editor: function (m, n) {
var o = this, p = this.tabela(m), q = g(); if (!p || !a.UI || !a.UI.modal) return false;
var r = d(p), s = this.contexto(), t = q.camposDisponiveis(r.categoria, s && s.res, r.tipo);
var u = n || "campos";
function v(C) { if (r.calculados && r.calculados[C]) return { id: C, nome: r.calculados[C].nome, dado: r.calculados[C].dado }; return t.porId[C] || { id: C, nome: C, dado: "texto" }; }
function w(C, D, E) {
var F = E || t.lista.map(function (G) { return G.id; }).concat(Object.keys(r.calculados || {}));
return (D ? '<option value="">(nenhum)</option>' : "") + F.map(function (G) { return '<option value="' + e(G) + '"' + (G === C ? " selected" : "") + ">" + e(v(G).nome) + "</option>"; }).join("");
}
function x() {
var C = "";
if (u === "campos") {
var D = {}; r.campos.forEach(function (J) { D[J] = 1; });
C += '<div class="p5t-campos"><div><b>Campos disponíveis</b><input type="search" placeholder="Buscar" data-p5t-busca><select multiple size="12" data-p5t-disp>' +
t.lista.filter(function (J) { return !D[J.id]; }).map(function (J) { return '<option value="' + e(J.id) + '" title="' + e(J.grupo || "") + '">' + e(J.nome) + "</option>"; }).join("") +
Object.keys(r.calculados || {}).filter(function (J) { return !D[J]; }).map(function (J) { return '<option value="' + e(J) + '">' + e(r.calculados[J].nome) + " (calculado)</option>"; }).join("") +
'</select></div><div class="p5t-campos-bt"><button type="button" class="btn" data-p5t-ed="add">Adicionar →</button><button type="button" class="btn" data-p5t-ed="rem">← Remover</button>' +
'<button type="button" class="btn" data-p5t-ed="sobe">Subir</button><button type="button" class="btn" data-p5t-ed="desce">Descer</button></div>' +
'<div><b>Campos da tabela (em ordem)</b><select multiple size="12" data-p5t-usados>' + r.campos.map(function (J) { return '<option value="' + e(J) + '">' + e(v(J).nome) + "</option>"; }).join("") + "</select></div></div>" +
'<details class="p5t-calc"><summary>Novo campo calculado</summary><div class="p5t-linha"><input type="text" placeholder="Nome (ex.: Área de reboco)" data-p5t-calc="nome" maxlength="80">' +
'<input type="text" placeholder="Fórmula (ex.: Área * 2)" data-p5t-calc="formula" maxlength="300"><select data-p5t-calc="dado">' +
[["numero", "Número"], ["comprimento", "Comprimento (m)"], ["area", "Área (m²)"], ["volume", "Volume (m³)"], ["massa", "Massa (kg)"]].map(function (J) { return '<option value="' + J[0] + '">' + J[1] + "</option>"; }).join("") +
'</select><button type="button" class="btn" data-p5t-ed="calc">Criar</button></div><p class="muted">Use o nome dos campos com _ no lugar do espaço: Altura_não_conectada * Comprimento.</p></details>';
} else if (u === "filtro") {
for (var E = 0; E < 4 || E < r.filtros.length; E++) {
var F = r.filtros[E] || { param: "", op: "igual", valor: "" };
C += '<div class="p5t-linha" data-p5t-filtro="' + E + '"><label>' + (E ? "E" : "Filtrar por") + ' <select data-p5t-f="param">' + w(F.param, true) + '</select></label><select data-p5t-f="op">' +
Object.keys(q.OPS_FILTRO).map(function (J) { return '<option value="' + J + '"' + (J === F.op ? " selected" : "") + ">" + q.OPS_FILTRO[J] + "</option>"; }).join("") +
'</select><input type="text" data-p5t-f="valor" value="' + e(F.valor == null ? "" : (typeof F.valor === "number" ? String(F.valor).replace(".", ",") : F.valor)) + '"></div>';
}
} else if (u === "ordenar") {
for (var G = 0; G < 4; G++) {
var H = r.ordenar[G] || { param: "", desc: false, cabecalho: false, rodape: false, totais: true, contagem: true };
C += '<fieldset class="p5t-ord" data-p5t-ord="' + G + '"><legend>' + (G ? "Depois por" : "Classificar por") + "</legend>" +
'<select data-p5t-o="param">' + w(H.param, true) + "</select>" +
'<label><input type="radio" name="p5t-o-' + G + '" data-p5t-o="cres"' + (!H.desc ? " checked" : "") + "> Crescente</label>" +
'<label><input type="radio" name="p5t-o-' + G + '" data-p5t-o="desc"' + (H.desc ? " checked" : "") + "> Decrescente</label>" +
'<label><input type="checkbox" data-p5t-o="cabecalho"' + (H.cabecalho ? " checked" : "") + "> Cabeçalho</label>" +
'<label><input type="checkbox" data-p5t-o="rodape"' + (H.rodape ? " checked" : "") + "> Rodapé</label>" +
'<label><input type="checkbox" data-p5t-o="contagem"' + (H.contagem !== false ? " checked" : "") + "> com contagem</label>" +
'<label><input type="checkbox" data-p5t-o="totais"' + (H.totais !== false ? " checked" : "") + "> com totais</label></fieldset>";
}
C += '<div class="p5t-linha"><label><input type="checkbox" data-p5t-g="totalGeral"' + (r.totalGeral ? " checked" : "") + "> Totais gerais</label>" +
'<label><input type="checkbox" data-p5t-g="itemizar"' + (r.itemizar !== false ? " checked" : "") + "> Itemizar cada ocorrência</label></div>";
} else if (u === "formato") {
C += '<table class="tbl p5t-fmt"><thead><tr><th>Campo</th><th>Cabeçalho</th><th>Casas</th><th>Unidade</th><th>Calcular totais</th><th>Ocultar</th></tr></thead><tbody>';
r.campos.forEach(function (J) {
var K = v(J), L = (r.formato || {})[J] || {}, M = q.UNS[K.dado], N = !!q.CASAS.hasOwnProperty(K.dado);
var O = L.total != null ? L.total : q.somaPadrao(K);
C += '<tr data-p5t-fmt="' + e(J) + '"><td>' + e(K.nome) + '</td><td><input type="text" data-p5t-x="titulo" value="' + e(L.titulo || "") + '" placeholder="' + e(K.nome) + '"></td>' +
"<td>" + (N ? '<input type="number" min="0" max="6" step="1" data-p5t-x="casas" value="' + (L.casas != null ? L.casas : q.CASAS[K.dado]) + '">' : "") + "</td>" +
"<td>" + (M ? '<select data-p5t-x="un">' + Object.keys(M).map(function (P) { return '<option value="' + e(P) + '"' + ((L.un || Object.keys(M)[0]) === P ? " selected" : "") + ">" + e(P) + "</option>"; }).join("") + "</select>" : "") + "</td>" +
"<td>" + (N ? '<input type="checkbox" data-p5t-x="total"' + (O ? " checked" : "") + ">" : "") + "</td>" +
'<td><input type="checkbox" data-p5t-x="oculto"' + (L.oculto ? " checked" : "") + "></td></tr>";
});
C += "</tbody></table>";
} else if (u === "aparencia") {
var I = h();
C += '<div class="p5t-form"><label>Nome da vista <input type="text" maxlength="80" data-p5t-g="nome" value="' + e(r.nome) + '"></label>' +
'<label>Fase <select data-p5t-g="fase">' + (I ? I.FASES : []).map(function (J) { return '<option value="' + e(J) + '"' + (J === r.fase ? " selected" : "") + ">" + e(J) + "</option>"; }).join("") + "</select></label>" +
'<label>Filtro da fase <select data-p5t-g="filtroFase">' + Object.keys(q.FILTROS_FASE).map(function (J) { return '<option value="' + J + '"' + (J === r.filtroFase ? " selected" : "") + ">" + q.FILTROS_FASE[J] + "</option>"; }).join("") + "</select></label></div>";
}
return C;
}
function y() {
return '<div class="tabs mod-abas" role="tablist">' + o.ABAS.map(function (C) {
return '<div class="tab' + (C[0] === u ? " ativa" : "") + '" role="tab" tabindex="0" aria-selected="' + (C[0] === u) + '" data-p5t-aba="' + C[0] + '">' + C[1] + "</div>";
}).join("") + "</div>";
}
function z() {
var C = document.querySelector("[data-p5t-editor]"); if (!C) return;
if (u === "filtro") {
r.filtros = [];
Array.prototype.forEach.call(C.querySelectorAll("[data-p5t-filtro]"), function (F) {
var G = F.querySelector('[data-p5t-f="param"]').value; if (!G) return;
var H = F.querySelector('[data-p5t-f="valor"]').value, I = String(H).trim(), J = Number((I.indexOf(",") >= 0 || /^-?\d{1,3}(\.\d{3})+$/.test(I) ? I.replace(/\./g, "") : I).replace(",", "."));
r.filtros.push({ param: G, op: F.querySelector('[data-p5t-f="op"]').value, valor: H.trim() !== "" && isFinite(J) && /^[-\d.,\s]+$/.test(H) ? J : H });
});
} else if (u === "ordenar") {
r.ordenar = [];
Array.prototype.forEach.call(C.querySelectorAll("[data-p5t-ord]"), function (F) {
var G = F.querySelector('[data-p5t-o="param"]').value; if (!G) return;
function H(K) { var L = F.querySelector('[data-p5t-o="' + K + '"]'); return !!(L && L.checked); }
var I = H("cabecalho"), J = H("rodape");
r.ordenar.push({ param: G, desc: H("desc"), agrupar: I || J, cabecalho: I, rodape: J, totais: H("totais"), contagem: H("contagem") });
});
var D = C.querySelector('[data-p5t-g="totalGeral"]'), E = C.querySelector('[data-p5t-g="itemizar"]');
if (D) r.totalGeral = D.checked; if (E) r.itemizar = E.checked;
} else if (u === "formato") {
r.formato = r.formato || {};
Array.prototype.forEach.call(C.querySelectorAll("[data-p5t-fmt]"), function (F) {
var G = F.getAttribute("data-p5t-fmt"), H = {}, I;
I = F.querySelector('[data-p5t-x="titulo"]'); if (I && I.value.trim()) H.titulo = I.value.trim();
I = F.querySelector('[data-p5t-x="casas"]'); if (I && I.value !== "") H.casas = Number(I.value);
I = F.querySelector('[data-p5t-x="un"]'); if (I) H.un = I.value;
I = F.querySelector('[data-p5t-x="total"]'); if (I) H.total = I.checked;
I = F.querySelector('[data-p5t-x="oculto"]'); if (I && I.checked) H.oculto = true;
r.formato[G] = H;
});
} else if (u === "aparencia") {
["nome", "fase", "filtroFase"].forEach(function (F) { var G = C.querySelector('[data-p5t-g="' + F + '"]'); if (G) r[F] = F === "nome" ? G.value.trim() : G.value; });
}
}
function A() {
var C = document.querySelector("[data-p5t-editor]"); if (!C) return;
C.innerHTML = y() + '<div class="p5t-painel" data-p5t-painel="' + u + '">' + x() + "</div>";
}
a.UI.modal("Propriedades da tabela — " + p.nome, '<div class="p5t-editor" data-p5t-editor data-modal-largo></div>', [
{ texto: "Cancelar", classe: "ghost", onClick: function () { a.UI.fecharModal(); } },
{ texto: "OK", classe: "primary", onClick: function () {
z();
var C = g().opTabela(o.estado(), r, p.id);
if (!C.ok) { j(C.motivo, "erro"); return; }
a.UI.fecharModal();
if (o._op(C.op)) { o._arvore(); o._renomearAba(k + p.id, C.op.tabela.nome); i("Tabela \"" + C.op.tabela.nome + "\" atualizada. Ctrl+Z desfaz."); }
} }
]);
var B = document.querySelector("[data-p5t-editor]"); if (!B) return false;
A();
B.addEventListener("click", function (C) {
var D = C.target.closest ? C.target.closest("[data-p5t-aba]") : null;
if (D) { z(); u = D.getAttribute("data-p5t-aba"); A(); return; }
var E = C.target.closest ? C.target.closest("[data-p5t-ed]") : null; if (!E) return;
var F = E.getAttribute("data-p5t-ed"), G = B.querySelector("[data-p5t-disp]"), H = B.querySelector("[data-p5t-usados]");
function I(S) { return S ? Array.prototype.filter.call(S.options, function (T) { return T.selected; }).map(function (T) { return T.value; }) : []; }
if (F === "add") I(G).forEach(function (S) { if (r.campos.indexOf(S) < 0) r.campos.push(S); });
if (F === "rem") { var J = I(H); r.campos = r.campos.filter(function (S) { return J.indexOf(S) < 0; }); }
if (F === "sobe" || F === "desce") {
var K = I(H)[0], L = r.campos.indexOf(K), M = F === "sobe" ? L - 1 : L + 1;
if (L >= 0 && M >= 0 && M < r.campos.length) { r.campos[L] = r.campos[M]; r.campos[M] = K; }
A(); var N = document.querySelector("[data-p5t-usados]"); if (N) Array.prototype.forEach.call(N.options, function (S) { S.selected = S.value === K; });
return;
}
if (F === "calc") {
var O = B.querySelector('[data-p5t-calc="nome"]').value.trim(), P = B.querySelector('[data-p5t-calc="formula"]').value.trim(), Q = B.querySelector('[data-p5t-calc="dado"]').value;
if (!O || !P) { j("O campo calculado precisa de nome e fórmula.", "aviso"); return; }
var R = "CALC:" + (O.toLowerCase().normalize ? O.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "") : O.toLowerCase()).replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "").slice(0, 40);
r.calculados = r.calculados || {}; r.calculados[R] = { nome: O, formula: P, dado: Q };
if (r.campos.indexOf(R) < 0) r.campos.push(R);
}
A();
});
B.addEventListener("input", function (C) {
if (!C.target.hasAttribute || !C.target.hasAttribute("data-p5t-busca")) return;
var D = C.target.value.toLowerCase(), E = B.querySelector("[data-p5t-disp]");
if (E) Array.prototype.forEach.call(E.options, function (F) { F.hidden = D && F.textContent.toLowerCase().indexOf(D) < 0; });
});
B.addEventListener("dblclick", function (C) {
var D = C.target && C.target.tagName === "OPTION" ? C.target : null; if (!D) return;
var E = D.parentNode;
if (E.hasAttribute("data-p5t-disp")) { if (r.campos.indexOf(D.value) < 0) r.campos.push(D.value); A(); }
else if (E.hasAttribute("data-p5t-usados")) { r.campos = r.campos.filter(function (F) { return F !== D.value; }); A(); }
});
return true;
}
};
a.BimTabelaUI = l;
if (typeof module !== "undefined" && module.exports) module.exports = l;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
