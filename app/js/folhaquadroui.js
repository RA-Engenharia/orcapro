/*RA:fd956c0e4aa7a4690b48b35d86c7939f:2b628e5002ad34d0ba766873ac25888d*/
(function (a) {
"use strict";
function b() { return a.FolhaQuadro; }
function c() { return a.FolhaDesenho; }
function d(l) { return l && l.length ? l : []; }
function e(l) { return JSON.parse(JSON.stringify(l)); }
function f(l) { return String(l == null ? "" : l).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function g(l) { var m = parseFloat(String(l).replace(",", ".")); return isFinite(m) ? m : null; }
function h(l) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(l); else if (a.UI && a.UI.status) a.UI.status(l); } catch (m) {} }
function i(l) { try { if (a.UI && a.UI.toast) a.UI.toast(l, "aviso"); } catch (m) {} h(l); }
var j = { folhas: "Lista de folhas", vistas: "Lista de vistas", revisoes: "Lista de revisões", esquadrias: "Portas e janelas", cobertura: "Quadro da cobertura", demolicao: "Tabela de demolição", construcao: "Tabela de construção" };
var k = {
_cache: {},
dados: function (l, m) {
var n = m.tipo + "|" + (m.id || m.cat || m.qual) + "|" + (l.obraKey ? l.obraKey() : ""), o = this._cache[n], p = Date.now();
if (o && p - o.em < 1500) return o.v;
var q = null;
try { q = this._ler(l, m); } catch (r) { q = null; }
this._cache[n] = { em: p, v: q };
return q;
},
_ler: function (l, m) {
var n = a.BimTabelaUI, o = a.BimTabela, p, q;
if (m.tipo === "bim" || m.tipo === "cat") {
if (!n || !o) return null;
var r = n.contexto(); if (!r) return null;
if (m.tipo === "bim") { p = n.gerar(m.id); if (!p || !p.tabela) return null; }
else { var s = b().PRONTAS[m.cat]; if (!s) return null; p = o.gerar(s.def, r); }
var t = b().deSaida(p); if (!t) return null;
t.titulo = m.tipo === "bim" ? String(p.tabela.nome || "").toUpperCase() : b().PRONTAS[m.cat].titulo;
t.pecas = p.contagem;
return t;
}
var u = m.qual;
if (u === "folhas" || u === "vistas" || u === "revisoes") return l.tabela(u);
q = l._estadoBim(); if (!q) return null;
if (u === "cobertura") return a.BimTelhado && a.BimTelhado.quadroCobertura ? a.BimTelhado.quadroCobertura(q, {}) : null;
var v = a.BimConstruirDemolir; return v && v.TABELAS && v.TABELAS[u] ? v.TABELAS[u](q, l._opcCD()) : null;
},
atualizar: function (l, m) {
var n = this, o = false;
if (!m || !b() || !c()) return false;
d(m.blocos).forEach(function (p, q) {
if (p.tipo !== "desenho" || p.forma !== "quadro" || !p.fonte) return;
var r = n.dados(l, p.fonte); if (!r) return;
var s = b().celulasDe(p.fonte, r);
if (JSON.stringify(s) === JSON.stringify(p.cel)) return;
var t = e(p); t.cel = s;
if (!s.length || s[0].length !== p.larg.length) delete t.larg;
var u = c().normalizar(t); if (u) { m.blocos[q] = u; o = true; }
});
return o;
},
por: function (l, m, n) {
var o = l.achar(m); if (!o || !c()) return false;
var p = o.geo.area, q = c().criar("quadro", n); if (!q) { i("A tabela ficou vazia."); return false; }
if (q.w > p.w - 10) { var r = (p.w - 10) / q.w; q.larg = q.larg.map(function (v) { return v * r; }); q = c().normalizar(q); }
var s = a.FolhaEditar.lugarLivre(o.folha.blocos, p, q.w, q.h); q.x = s.x; q.y = s.y;
var t = e(o.folha); t.blocos.push(q); l.gravarFolha(o, t);
var u = t.blocos.length - 1; l._sel = { id: m, ix: u, ixs: [u] }; l.pintar(m); l._pintarProps();
h("Tabela posta na folha: arraste para o lugar; dois cliques numa célula editam; o resto está em Propriedades.");
return true;
},
dialogo: function (l, m, n, o) {
if (!a.UI || !a.UI.modal) return false;
a.UI.modal(l, m, [{ texto: "Cancelar", classe: "ghost", onClick: function () { a.UI.fecharModal(); } },
{ texto: n, classe: "primary", onClick: function () { var p = {}; [].forEach.call(document.querySelectorAll("[data-pv-campo]"), function (q) { p[q.getAttribute("data-pv-campo")] = q.value; }); a.UI.fecharModal(); o(p); } }]);
return true;
},
nova: function (l, m) {
var n = this, o = function (p, q, r, s) { return '<label style="display:inline-block;width:' + s + ';margin:4px 1%;font-size:12.5px">' + q + '<br><input data-pv-campo="' + p + '" value="' + f(r) + '" style="width:100%"></label>'; };
return this.dialogo("Tabela na folha", o("tit", "Título (opcional)", "", "98%") + o("nl", "Linhas (com o cabeçalho)", 4, "31%") + o("nc", "Colunas", 3, "31%") +
'<label style="display:block;margin:6px 1%;font-size:12.5px">Ou cole aqui do Excel (a primeira linha é o cabeçalho)<br><textarea data-pv-campo="colado" rows="7" style="width:100%;font-family:monospace;white-space:pre" wrap="off"></textarea></label>', "Pôr na folha", function (p) {
var q = b().deTexto(p.colado);
if (!q.length) {
var r = Math.round(g(p.nl)), s = Math.round(g(p.nc));
if (!(r >= 1 && r <= 100 && s >= 1 && s <= 20)) { i("Linhas de 1 a 100 e colunas de 1 a 20."); return; }
q = b().vazia(r, s);
n.por(l, m, { cel: q, tit: p.tit, larg: q[0].map(function () { return 30; }) });
} else n.por(l, m, { cel: q, tit: p.tit });
});
},
doModelo: function (l, m, n) {
var o = this.dados(l, n);
if (!o) { i("Abra o modelo da obra primeiro."); return false; }
if (!d(o.linhas).length || (n.tipo === "cat" && !o.pecas)) { i("O modelo não tem o que listar em " + String(o.titulo || "").toLowerCase() + ": a tabela não foi posta."); return false; }
return this.por(l, m, { cel: b().celulasDe(n, o), tit: o.titulo, fonte: n });
},
escolher: function (l, m) {
var n = this, o = a.BimTabelaUI, p = [];
try { p = o && o.ativo() ? o.tabelas() : []; } catch (r) { p = []; }
var q = p.map(function (r) { return ["bim|" + r.id, "Tabela do modelo: " + r.nome]; })
.concat(Object.keys(j).map(function (r) { return ["lista|" + r, j[r]]; }));
return this.dialogo("Tabela do modelo na folha", '<label style="display:block;font-size:12.5px">Qual tabela<br><select data-pv-campo="qual" style="width:100%">' + q.map(function (r) { return '<option value="' + f(r[0]) + '">' + f(r[1]) + "</option>"; }).join("") + "</select></label>" +
'<p class="muted" style="font-size:12px;margin:8px 0 0">Fica ligada ao modelo: muda junto com ele.</p>', "Pôr na folha", function (r) {
var s = String(r.qual).split("|");
n.doModelo(l, m, s[0] === "bim" ? { tipo: "bim", id: s[1] } : { tipo: "lista", qual: s[1] });
});
},
_bloco: function (l, m, n) { var o = l.achar(m), p = o && o.folha.blocos[n]; return p && p.tipo === "desenho" && p.forma === "quadro" ? { a: o, b: p } : null; },
trocar: function (l, m, n, o, p) {
var q = this._bloco(l, m, n); if (!q) return false;
var r = e(q.b); if (o(r) === false) return false;
var s = c().normalizar(r); if (!s) return false;
var t = e(q.a.folha); t.blocos[n] = s; l.gravarFolha(q.a, t); l.pintar(m); l._pintarProps(); if (p) h(p);
return true;
},
editarCelula: function (l, m, n, o, p) {
var q = this, r = this._bloco(l, m, n); if (!r) return false;
if (r.b.fonte) { i("Tabela ligada ao modelo: os valores vêm dele. Para escrever à mão, use Propriedades › Desligar do modelo."); return false; }
var s = b().celulaEm(r.b, o, p); if (!s) return false;
return this.dialogo("Célula " + b().nomeRef(s.l, s.c), '<input data-pv-campo="v" value="' + f(r.b.cel[s.l][s.c]) + '" style="width:100%">', "Aplicar", function (t) {
q.trocar(l, m, n, function (u) { u.cel[s.l][s.c] = t.v; }, "Célula " + b().nomeRef(s.l, s.c) + " alterada.");
});
},
editarTudo: function (l, m, n) {
var o = this, p = this._bloco(l, m, n); if (!p) return false;
return this.dialogo("Editar a tabela", '<p class="muted" style="font-size:12px;margin:0 0 6px">Uma linha da tabela por linha; colunas separadas por Tab (cole direto do Excel).</p><textarea data-pv-campo="v" rows="14" wrap="off" style="width:100%;font-family:monospace;white-space:pre">' + f(b().paraTexto(p.b.cel)) + "</textarea>", "Aplicar", function (q) {
var r = b().deTexto(q.v); if (!r.length) { i("A tabela ficou vazia: nada foi mudado."); return; }
o.trocar(l, m, n, function (s) { if (s.cel[0].length !== r[0].length) delete s.larg; s.cel = r; }, "Tabela alterada.");
});
},
dividir: function (l, m, n, o) {
var p = this._bloco(l, m, n); if (!p) return false;
var q = b().dividir(p.b, o), r = p.b.cel.length - (p.b.cab ? 1 : 0);
if (!q) { i("Digite quantas linhas ficam na primeira parte (de 1 a " + Math.max(1, r - 1) + ")."); return false; }
var s = e(p.a.folha); s.blocos.splice(n, 1, c().normalizar(q[0]), c().normalizar(q[1])); l.gravarFolha(p.a, s);
l._sel = { id: m, ix: n + 1, ixs: [n + 1] }; l.pintar(m); l._pintarProps(); h("Tabela dividida: a segunda parte está ao lado (arraste para o lugar).");
return true;
},
params: function (l, m, n, o) {
var p = this, q = function (t) { return String(t).replace(".", ","); };
var r = function (t, u, v) { return { id: t, rotulo: "", tipo: "botao", rotuloBotao: u, fn: v }; };
var s = [
{ id: "d:tit", rotulo: "Título", tipo: "texto", valor: o.tit || "" },
{ id: "d:alt", rotulo: "Altura da letra (mm)", tipo: "texto", valor: q(o.alt) },
{ id: "d:rh", rotulo: "Altura da linha (mm)", tipo: "texto", valor: q(o.rh) },
{ id: "d:larg", rotulo: "Larguras das colunas (mm; ;)", tipo: "texto", valor: o.larg.map(function (t) { return q(Math.round(t * 10) / 10); }).join("; ") },
{ id: "d:cab", rotulo: "Primeira linha é cabeçalho", tipo: "sim-nao", valor: !!o.cab },
{ id: "d:bordas", rotulo: "Bordas", tipo: "lista", valor: o.bordas, opcoes: [{ id: "todas", rotulo: "Todas" }, { id: "externas", rotulo: "Só por fora" }, { id: "nenhuma", rotulo: "Nenhuma" }] },
{ id: "d:alin", rotulo: "Alinhamento das células", tipo: "lista", valor: o.alin, opcoes: [{ id: "centro", rotulo: "Centro" }, { id: "esq", rotulo: "Esquerda" }, { id: "dir", rotulo: "Direita" }] },
{ id: "d:fundo", rotulo: "Fundo do cabeçalho", tipo: "lista", valor: o.fundo, opcoes: [{ id: "#eef2f5", rotulo: "Cinza claro" }, { id: "#d6e6f5", rotulo: "Azul claro" }, { id: "#fff2cc", rotulo: "Amarelo claro" }, { id: "", rotulo: "Sem fundo" }] },
{ id: "d:juntar", rotulo: "Juntar células (ex.: A1:C1)", tipo: "texto", valor: "" }
];
if (o.juntas.length) s.push({ id: "d:juntas", rotulo: "Juntas", leitura: true, valor: b().faixas(o.juntas) }, r("d:separar", "Separar as células juntas", function () { p.trocar(l, m, n, function (t) { t.juntas = []; }, "Células separadas."); }));
s.push({ id: "d:dividir", rotulo: "Dividir: linhas na 1ª parte", tipo: "texto", valor: "" });
s.push(r("d:larguras", "Ajustar larguras ao texto", function () { p.trocar(l, m, n, function (t) { delete t.larg; }, "Larguras ajustadas."); }));
if (o.fonte) {
s.push({ id: "d:fonte", rotulo: "Ligada ao modelo", leitura: true, valor: o.fonte.tipo === "lista" ? j[o.fonte.qual] : "Quantitativo (atualiza sozinha)" });
s.push(r("d:desligar", "Desligar do modelo (editar à mão)", function () { p.trocar(l, m, n, function (t) { delete t.fonte; }, "Desligada: os valores agora são seus."); }));
} else s.push(r("d:editar", "Editar ou colar do Excel", function () { p.editarTudo(l, m, n); }));
return s;
},
mudar: function (l, m, n, o, p, q) {
var r = String(p).slice(2), s = g(q);
if (r === "tit") o.tit = String(q);
else if (r === "alt") { if (!(s >= 1.2 && s <= 10)) { i("Altura da letra de 1,2 a 10 mm."); return null; } o.rh = s * 2.4; o.alt = s; }
else if (r === "rh") { if (!(s > 0 && s <= 40)) { i("Altura da linha inválida."); return null; } o.rh = s; }
else if (r === "larg") { var t = String(q).split(";").map(function (x) { return g(x); }).filter(function (x) { return x > 0; }); if (t.length !== o.cel[0].length) { i("Digite " + o.cel[0].length + " larguras, separadas por ponto e vírgula."); return null; } o.larg = t; }
else if (r === "cab") o.cab = !!q && q !== "false";
else if (r === "bordas" || r === "alin" || r === "fundo") o[r] = String(q);
else if (r === "juntar") {
var u = b().lerFaixa(q); if (!u) { i("Digite a faixa como no Excel: A1:C1 (colunas A a C da 1ª linha)."); return null; }
var v = b().juntasValidas(o.juntas, o.cel.length, o.cel[0].length), w = b().juntasValidas(v.concat([u]), o.cel.length, o.cel[0].length);
if (w.length === v.length) { i("Essa faixa sai da tabela ou cruza outra junção."); return null; }
o.juntas = w;
}
else if (r === "dividir") { if (q !== "") a.setTimeout(function () { k.dividir(l, m, n, s); }, 0); return null; }
else return false;
return true;
}
};
a.FolhaQuadroUI = k;
if (typeof module !== "undefined" && module.exports) module.exports = k;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
