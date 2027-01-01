/*RA:e19b5968edf0f801868882a8c1815ddc:2c9235475201154f79ed42f3eb1ce341*/
(function (a) {
"use strict";
function b() { return a.BimFoco || null; }
function c() { return a.BIM || null; }
function d() { return a.BimShell || null; }
function e() { return a.BimRibbon || null; }
function f(k) { return String(k == null ? "" : k).replace(/[&<>"]/g, function (l) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[l]; }); }
function g(k) { try { if (d() && d().status) d().status(k); } catch (l) {} }
function h(k, l) { try { return (a.IconesBim || a.Icones) ? (a.IconesBim || a.Icones).get(k, 16) : ""; } catch (m) { return ""; } }
var i = { coordenacao: "completo", arquitetura: "civil", hidrossanitario: "hidraulica", eletrica: "eletrica", estrutura: "estrutura" };
var j = {
_painel: null,
_eventos: false,
sincronizar: function () {
var k = b(), l = a.BimDisciplinas;
if (!k || !l) return false;
if (!this._montou) {
this._montou = true;
if (this.livre()) { this.aplicarVista(this._ativa, this._ativaTipo); this._pintarCaixa(); return false; }
if (this._ler3()[this._ativa] || (this._ehDois(this._ativa) && this._explicita(this._ativa))) { this._sinc = true; try { return this.aplicarVista(this._ativa, this._ativaTipo); } finally { this._sinc = false; } }
}
var m = "completo"; try { m = l.atual(); } catch (p) {}
var n = k.set({ disc: k.daFita(m) });
if (n) { try { var o = c(); if (o && o.foco) o.foco({}); } catch (p) {} this.repintar(); }
this._pintarCaixa();
return n;
},
CHAVE_RL: "orcapro:bim:realce:v1", _rl: null,
livre: function () { var k = a.BimDisciplinas; try { return !!(k && k.atual() === "completo"); } catch (l) { return false; } },
_lerR: function () {
if (this._rl) return this._rl;
var k = {}; try { k = JSON.parse(a.localStorage.getItem(this.CHAVE_RL) || "{}") || {}; } catch (l) { k = {}; }
return (this._rl = k);
},
realce: function (k) { return this._lerR()[k || this._ativa] || ""; },
realceDaVista: function (k) {
var l = b(); if (!l || !this.livre() || !this._ehDois(k)) return null;
var m = this.realce(k); if (!m) return null;
if (m === "nenhuma" && this._arqPura(k)) return null;
return m === "nenhuma" ? "coordenacao" : l.paraVista(m);
},
_arqPura: function (k) {
var l = a.BimAparencia, m = a.BimModeloVista, n = a.BimEstiloVista; if (!l || !l.ligada || !l.ligada() || !m || !m.estado) return false;
try { var o = m.estado(), p = m.efetivo(o.vistas[k] || {}, o); return !!((n && n.soArquitetura && n.soArquitetura(p)) || (m._foraDaArq && m._foraDaArq(p, null))); } catch (q) { return false; }
},
destacar: function (k, l) {
var m = b(); l = l || this._ativa; if (!m) return false;
k = String(k || "");
if (k && k !== "nenhuma" && !m.DISC_VIS.some(function (p) { return p.id === k; })) return false;
if (!this.livre() || this._ativaTipo === "folha" || this._ativaTipo === "delim") return false;
var n = this._lerR(), o = this.realceDaVista(l);
if (k) n[l] = k; else delete n[l];
try { a.localStorage.setItem(this.CHAVE_RL, JSON.stringify(n)); } catch (p) {}
if (this._ehDois(l)) { if (o !== this.realceDaVista(l)) { try { a.BimModeloVista._redesenhar(l, true); } catch (p) {} } }
else this.aplicarVista(l, this._ativaTipo);
this._pintarCaixa(); this.repintar();
g(this.frase());
return true;
},
modeloEscolhido: function () {
var k = this._lerR(), l = 0; Object.keys(k).forEach(function (m) { if (k[m] === "nenhuma") { delete k[m]; l++; } });
if (l) { try { a.localStorage.setItem(this.CHAVE_RL, JSON.stringify(k)); } catch (m) {} }
return l;
},
_temModelo: function (k) { var l = a.BimModeloVista; try { return !!(l && l.visualDe && l.visualDe(k)); } catch (m) { return false; } },
_rotuloDaVista: function (k) {
var l = b(), m = l.daVista(this.discDaVista(k, "2d")), n = "";
l.DISC_VIS.forEach(function (o) { if (o.id === m) n = o.rotulo; });
return n;
},
_rotuloDoModelo3d: function () {
var k = a.BimModeloVista, l = a.BimVisual, m = null, n = null, o = ""; if (!k || !k.visualDe || !l) return "";
try { m = k.visualDe(null); n = m ? l.ler(m.id, "tres") : null; n = n && n.tres; } catch (p) { n = null; }
if (n && n.foco && n.foco.disc) b().DISC_VIS.forEach(function (p) { if (p.id === n.foco.disc) o = p.rotulo; });
return o;
},
_pintarCaixa: function () {
var k = b(), l = a.document; if (!k || !l || !l.querySelector) return;
var m = l.querySelector("[data-rv-destacar-caixa]"), n = l.querySelector("[data-rv-destacar]"); if (!m || !n) return;
var o = this.livre() && this._ativaTipo !== "folha" && this._ativaTipo !== "delim";
m.hidden = !o; m.style.display = o ? "inline-flex" : "none"; if (!o) return;
var p = this._ehDois(this._ativa), q = p ? this._rotuloDaVista(this._ativa) : this._rotuloDoModelo3d(), r = this.realce(this._ativa) || (q ? "" : "nenhuma");
var s = (q ? '<option value="">Como ' + (p ? "a vista" : "o modelo") + " (" + f(q) + ")</option>" : "") + '<option value="nenhuma">Nenhuma</option>' +
k.DISC_VIS.map(function (t) { return '<option value="' + t.id + '">' + f(t.rotulo) + "</option>"; }).join("");
if (n._h !== s) { n.innerHTML = s; n._h = s; }
n.value = r;
},
_ativa: "3d", _ativaTipo: "3d", _v3: null, _sinc: false,
_ler3: function () {
if (this._v3) return this._v3;
var k = {}; try { k = JSON.parse(a.localStorage.getItem("orcapro:bim:vistadisc:v1") || "{}") || {}; } catch (l) { k = {}; }
return (this._v3 = k);
},
_gravar3: function () { try { a.localStorage.setItem("orcapro:bim:vistadisc:v1", JSON.stringify(this._v3 || {})); } catch (k) {} },
_ehDois: function (k) { var l = a.Bim2D; return !!(l && l.ehVista2d && l.ehVista2d(k)); },
discDaVista: function (k, l) {
k = k || this._ativa; l = l || (k === this._ativa ? this._ativaTipo : null);
var m = b(); if (!m) return null;
if (this._ehDois(k)) {
var n = a.BimModeloVista, o = a.Bim2D;
if (!n || !o) return "arquitetura";
try {
var p = n.vistaObj(k, o.def(k));
if (!p) return "arquitetura";
return n.efetivo(p, n.estado()).disciplina || "arquitetura";
} catch (r) { return "arquitetura"; }
}
if (l === "folha" || l === "2d" || l === "delim") return null;
var q = this._ler3();
if (this.livre() && k === this._ativa && !this._cru) return "coordenacao";
if (q[k]) return q[k];
return m.paraVista(m.get().disc);
},
_gravarVista: function (k, l) {
if (this._ehDois(k)) {
var m = a.BimModeloVista, n = a.Bim2D; if (!m || !n || !m.DISCIPLINAS[l]) return false;
var o = m.vistaObj(k, n.def(k)); if (!o) return false;
var p = m.efetivo(o, m.estado());
if (p.travados && p.travados.disciplina) return false;
if (o.disciplina === l && o.discExp === true) return true;
o.disciplina = l; o.discExp = true; m.gravar();
try { m._redesenhar(k, true); } catch (s) {}
try { if (m._arvore) m._arvore(); } catch (s) {}
try { if (a.BimFolhaUI && a.BimFolhaUI._desenhos) { var q = a.BimFolhaUI._desenhos; Object.keys(q).forEach(function (s) { if (s === k || s.indexOf(k + "@") === 0 || s.indexOf(k + "#") === 0) delete q[s]; }); } } catch (s) {}
return true;
}
var r = this._ler3(); if (r[k] === l) return true;
r[k] = l; this._gravar3(); return true;
},
aplicarVista: function (k, l, m) {
var n = b(); if (!n) return false;
if (this.livre() && !m) {
var o = { disc: "coordenacao" }; if (!this._ehDois(k)) { var p = this.realce(k); o.realce = p === "nenhuma" ? "" : p; }
var q = n.set(o);
if (q) { try { var r = c(); if (r && r.foco) r.foco({}); } catch (A) {} }
this._pintarCaixa(); this.repintar();
return q;
}
this._cru = true; var s; try { s = this.discDaVista(k, l); } finally { this._cru = false; }
if (s == null) return false;
if (this._ehDois(k) && !this._explicita(k)) return false;
var t = n.daVista(s), u = n.set({ disc: t, vista: true });
var v = a.BimDisciplinas, w = d();
if (v && w) {
var x = i[t] || null;
try {
if (x && x !== v.atual()) {
var y = v.escolher(x);
if (y && y.ok) { if (w._aplicarDisc) w._aplicarDisc(); if (w.pintarFita) w.pintarFita(); this._refazerImplicitas(k); }
}
} catch (A) {}
}
if (u) { try { var z = c(); if (z && z.foco) z.foco({}); } catch (A) {} }
this.repintar();
return u;
},
_explicita: function (k) {
var l = a.BimModeloVista, m = a.Bim2D; if (!l || !m) return false;
try { var n = l.vistaObj(k, m.def(k)); return !!(n && n.discExp === true); } catch (o) { return false; }
},
_refazerImplicitas: function (k) {
var l = a.BimModeloVista, m = a.Bim2D; if (!l || !m || !m._cache) return;
var n = this;
Object.keys(m._cache).forEach(function (o) {
if (o === k || !n._ehDois(o) || n._explicita(o)) return;
try { l._redesenhar(o, true); } catch (p) {}
});
},
vistaAtiva: function (k, l) {
this._ativa = k || "3d"; this._ativaTipo = l || (this._ativa === "3d" ? "3d" : "2d");
this._pintarCaixa();
if (this._ativaTipo === "folha" || this._ativaTipo === "delim") return false;
if (this.livre() && this._rlDito != null && this._rlDito !== (this.realce(this._ativa) || "")) g(this.frase());
if (!this._ehDois(this._ativa)) { var m = this._ler3(), n = b(); if (n && !m[this._ativa]) { m[this._ativa] = n.paraVista(n.get().disc); this._gravar3(); } }
this._sinc = true; try { return this.aplicarVista(this._ativa, this._ativaTipo); } finally { this._sinc = false; }
},
vistaMudou: function (k) { if (k && k === this._ativa) this.aplicarVista(k, this._ativaTipo, true); else if (k && this._ehDois(k) && !this._ativa) this._ativa = k; },
definirVista: function (k, l) {
var m = b(); if (!m || !m.DA_VISTA[l]) return false;
this._gravarVista(k, l);
if (k === this._ativa) this.aplicarVista(k, this._ativaTipo, true);
g(this.frase());
return true;
},
daFita: function (k) {
var l = b(); if (!l || this._sinc) return false;
if (this._ativaTipo === "folha" || this._ativaTipo === "delim") return false;
if (k === "completo" && this._ehDois(this._ativa)) {
if (this._rotuloDaVista(this._ativa) && !this._temModelo(this._ativa)) this.destacar("nenhuma");
this._refazerImplicitas(this._ativa); this._pintarCaixa();
return true;
}
var m = this._ehDois(this._ativa) && !!this.realce(this._ativa);
var n = l.paraVista(l.daFita(k));
var o = this._gravarVista(this._ativa, n);
if (!o) { g("A disciplina desta vista é controlada pelo modelo de vista: tire o modelo para mudar só nela."); this.aplicarVista(this._ativa, this._ativaTipo); return false; }
try { if (d() && d().repintarVista) d().repintarVista(); } catch (p) {}
this._refazerImplicitas(this._ativa);
if (m) { try { a.BimModeloVista._redesenhar(this._ativa, true); } catch (p) {} }
this._pintarCaixa();
return true;
},
selecionavelNaVista: function (k, l) {
var m = b(); if (!m || this.livre()) return true;
var n = this.discDaVista(k, "2d"); if (n == null || m.daVista(n) === "coordenacao") return true;
var o = this._info(l); if (!o) return true;
if (m.daVista(n) === "hidrossanitario" && c() && c().famComPontoHidro && c().famComPontoHidro(l)) return true;
return !m.fundoNaVista(n, o.tipo, o.disc);
},
_info: function (k) {
var l = c(), m = l && l.elementos; if (!m) return null;
if (!this._idx || this._idxN !== m.length || this._idxRef !== m) {
var n = {}; for (var o = 0; o < m.length; o++) { var p = m[o]; if (p && p.uid != null) n[p.uid] = { tipo: p.tipo, disc: p.disciplina }; }
this._idx = n; this._idxN = m.length; this._idxRef = m;
}
return this._idx[k] || null;
},
frase: function () {
var k = b(); if (!k) return "";
var l = k.get(), m = null;
k.DISCIPLINAS.concat(k.DISC_VIS).forEach(function (q) { if (q.id === l.disc && !m) m = q; });
if (!m || l.disc === "coordenacao") {
var n = this.realce(this._ativa), o = ""; k.DISC_VIS.forEach(function (q) { if (q.id === n) o = q.rotulo; });
this._rlDito = n || "";
return "Coordenação: todas as disciplinas liberadas" + (o ? "; " + o + " em destaque, as outras em meio-tom e também clicáveis." : ".");
}
var p = l.esmaecer && k.OCULTA_EM && k.OCULTA_EM[l.disc] ? Object.keys(k.OCULTA_EM[l.disc]).map(function (q) { var r = null; k.DISC_VIS.forEach(function (s) { if (s.id === q) r = s.rotulo; }); return r || q; }) : [];
if (p.length) return m.rotulo + " em foco: " + p.join(", ").replace(/^./, function (q) { return q.toUpperCase(); }) + " oculta; as outras disciplinas ficam esmaecidas e sem clique.";
return m.rotulo + " em foco: as outras disciplinas ficam esmaecidas e sem clique" + (l.esmaecer ? "." : " (desligado no painel Visibilidade por categoria).");
},
registrar: function (k, l) {
var m = this, n = e(); if (!n || !k) return false;
n.acrescentar("vista", "Vista", "Exibir", [
{ id: "foco-categorias", rotulo: "Visibilidade\npor categoria", icone: "olho", grande: true, tipo: "alterna", requer: "modelo",
dica: "Liga e desliga cada categoria (paredes, tubos, conexões, pilares…) e muda a transparência dela — e escolhe a disciplina em foco: as outras ficam esmaecidas e sem clique. Só gráfico: não muda o modelo." }
]);
n.acrescentar("vista", "Vista", "Exibir", [
{ id: "cotas-ocultar", rotulo: "Ocultar\ncotas 3D", icone: "regua", grande: true, tipo: "alterna", requer: "modelo",
dica: "Esconde (ou mostra) as cotas e os rótulos de medida que ficam sobre o 3D — as de seleção, as de precisão e as cotas gravadas. Só gráfico: nada é apagado, e as cotas da planta, do corte e da folha continuam. Fica lembrado por vista." }
]);
k["foco-categorias"] = function () { m.alternar(); return true; };
k["cotas-ocultar"] = function () { m.cotas(); return true; };
this._ligarEventos();
return true;
},
_ligarEventos: function () {
var k = this; if (this._eventos) return; this._eventos = true;
try {
a.addEventListener("bim:modelos", function () { k.restaurar(); k.repintar(); });
a.addEventListener("bim:foco", function () { k.repintar(); });
} catch (l) {}
},
aberto: function () { return !!(this._painel && this._painel.parentNode); },
alternar: function (k) {
var l = k == null ? !this.aberto() : !!k;
if (l) return this.abrir(); this.fechar(); return false;
},
fechar: function () {
if (this._painel && this._painel.parentNode) this._painel.parentNode.removeChild(this._painel);
this._painel = null;
try { if (e()) { e().setAtivo("foco-categorias", false); if (d() && d().pintarFita) d().pintarFita(); } } catch (k) {}
},
abrir: function () {
var k = d(), l = k && k.palco ? k.palco() : null, m = b();
if (!l || !m) return false;
if (this._painel && this._painel.parentNode) { this.repintar(); return true; }
var n = this, o = document.createElement("div");
o.className = "bim-foco-painel";
o.setAttribute("role", "dialog");
o.setAttribute("aria-label", "Visibilidade por categoria");
o.setAttribute("data-bim-foco", "1");
l.appendChild(o);
this._painel = o;
o.addEventListener("change", function (q) { n._mudou(q.target); });
o.addEventListener("click", function (q) {
var r = q.target && q.target.closest ? q.target.closest("[data-bf]") : null; if (!r) return;
var s = r.getAttribute("data-bf");
if (s === "fechar") n.fechar();
else if (s === "tudo") { m.restaurarCategorias(); n._aplicar(); g("Todas as disciplinas e categorias visíveis e opacas."); }
});
o.addEventListener("keydown", function (q) {
q.stopPropagation();
if (q.key === "Escape") { q.preventDefault(); n.fechar(); }
});
this.repintar();
try { if (e()) { e().setAtivo("foco-categorias", true); if (k.pintarFita) k.pintarFita(); } } catch (q) {}
try { var p = o.querySelector("select,input"); if (p) p.focus(); } catch (q) {}
return true;
},
VISTA: "3d",
_aplicar: function () {
var k = b();
try { var l = c(); if (l && l.foco) l.foco({}); } catch (m) {}
try { if (k) k.salvarVista(this.VISTA); } catch (m) {}
this._sincronizarBotao();
this._redesenhar2D();
this.repintar();
},
_redesenhar2D: function () {
var k = this; if (this._rd) return;
this._rd = setTimeout(function () {
k._rd = null;
try { var l = a.Bim2D; if (l && l._cache) Object.keys(l._cache).forEach(function (m) { try { l.redesenhar(m, true); } catch (n) {} }); } catch (m) {}
}, 120);
},
_sincronizarBotao: function () {
try { var k = b(), l = e(); if (k && l) { l.setAtivo("cotas-ocultar", !!k.cotasOc()); var m = d(); if (m && m.pintarFita) m.pintarFita(); } } catch (n) {}
},
cotas: function (k) {
var l = b(); if (!l) return false;
var m = k == null ? !l.cotasOc() : !!k;
l.set({ cotasOc: m });
this._aplicar();
g(m ? "Cotas escondidas no 3D (nada foi apagado; a planta, o corte e a folha mantêm as cotas). Clique de novo para mostrar." : "Cotas do 3D visíveis de novo.");
return m;
},
restaurar: function () {
var k = b(); if (!k || this._restaurado) return false;
var l = c(); try { if (!(l && l.elementos && l.elementos.length)) return false; } catch (q) { return false; }
this._restaurado = true;
var m = false; try { m = k.carregarVista(this.VISTA); } catch (q) {}
if (!m) return false;
try { if (l.foco) l.foco({}); } catch (q) {}
this._sincronizarBotao();
var n = k.get(), o = Object.keys(n.cats).length, p = Object.keys(n.discOc).length;
if (o || p) g("Visibilidade lembrada desta vista: " + (p ? p + (p === 1 ? " disciplina escondida" : " disciplinas escondidas") : "") + (p && o ? " e " : "") + (o ? o + (o === 1 ? " categoria alterada" : " categorias alteradas") : "") + ". Painel Visibilidade por categoria › Mostrar tudo desfaz.");
this.repintar();
return true;
},
_mudou: function (k) {
var l = b(); if (!l || !k) return;
if (k.hasAttribute("data-bf-disc")) {
var m = i[k.value] || "completo", n = d();
if (n && n.escolherDisciplina) { var o = n.escolherDisciplina(m); if (o && o.ok === false) { this.repintar(); return; } }
else { l.set({ disc: k.value }); this._aplicar(); }
this.repintar();
return;
}
if (k.hasAttribute("data-bf-realce")) { this.destacar(k.value || "nenhuma"); return; }
var p = k.getAttribute("data-bf-dvis");
if (p) {
var q = {}; q[p] = !k.checked; l.set({ discOc: q });
if (k.checked) { var r = {}; l.CATEGORIAS.forEach(function (w) { if (w.disc === p) r[w.id] = { vis: true }; }); l.set({ cats: r }); }
this._aplicar(); g(k.checked ? "Disciplina visível." : "Disciplina escondida (" + p + "): só visible=false, nada foi apagado."); return;
}
if (k.hasAttribute("data-bf-cotas")) { this.cotas(!!k.checked); return; }
if (k.hasAttribute("data-bf-esm")) { l.set({ esmaecer: !!k.checked }); this._aplicar(); g(this.frase()); return; }
var s = k.getAttribute("data-bf-vis"), t = k.getAttribute("data-bf-op");
if (s) { var u = {}; u[s] = { vis: !!k.checked }; l.set({ cats: u }); this._aplicar(); return; }
if (t) { var v = {}; v[t] = { op: +k.value }; l.set({ cats: v }); this._aplicar(); }
},
repintar: function () {
var k = this._painel, l = b(); if (!k || !k.parentNode || !l) return;
var m = c(), n = l.get(), o = null;
try { o = m && m.foco ? m.foco() : null; } catch (v) { o = null; }
var p = (o && o.grupos) || [];
var q = document.activeElement;
var r = '<div class="bf-cab"><b>Visibilidade por categoria</b><button type="button" class="bf-x" data-bf="fechar" aria-label="Fechar" title="Fechar (Esc)">' + h("fechar", 12) + "</button></div>";
r += '<div class="bf-disc"><label>Disciplina em foco <select data-bf-disc="1" aria-label="Disciplina em foco">' +
l.DISCIPLINAS.map(function (v) { return '<option value="' + v.id + '"' + (v.id === n.disc ? " selected" : "") + ">" + f(v.rotulo) + "</option>"; }).join("") + "</select></label>" +
'<label class="bf-esm"><input type="checkbox" data-bf-esm="1"' + (n.esmaecer ? " checked" : "") + '> Esmaecer as outras e travar o clique nelas</label>' +
(n.disc === "coordenacao" ? '<label>Destacar <select data-bf-realce="1" aria-label="Disciplina em destaque">' + [{ id: "", rotulo: "Nenhuma" }].concat(l.DISC_VIS).map(function (v) { return '<option value="' + v.id + '"' + (v.id === n.realce ? " selected" : "") + ">" + f(v.rotulo) + "</option>"; }).join("") + "</select></label>" : "") + "</div>";
r += '<div class="bf-cotas bf-topo"><label><input type="checkbox" data-bf-cotas="1"' + (n.cotasOc ? " checked" : "") + '> Ocultar cotas no 3D</label>' +
'<span class="bf-nota">Só esconde: as cotas continuam gravadas e saem na planta, no corte e na folha.</span></div>';
if (!p.length) r += '<p class="bf-vazio">Abra um modelo para ver as categorias.</p>';
p.forEach(function (v) {
var w = !!(n.discOc && n.discOc[v.disc]), x = 0;
v.itens.forEach(function (z) { var A = n.cats[z.id]; if (w || (A && A.vis === false)) x++; });
var y = w || x === v.itens.length ? "off" : x ? "meio" : "on";
r += '<div class="bf-grupo' + (y === "off" ? " bf-goff" : "") + '"><div class="bf-gtit">' + (v.disc === "outros" ? f(v.rotulo) :
'<label class="bf-gnome"><input type="checkbox" data-bf-dvis="' + v.disc + '" data-bf-meio="' + (y === "meio" ? "1" : "0") + '"' + (y === "on" || y === "meio" ? " checked" : "") + ' aria-label="Mostrar a disciplina ' + f(v.rotulo) + ' inteira" title="Esconde ou mostra a disciplina inteira num clique"> ' + f(v.rotulo) + '</label><span class="bf-n">' + (v.n || "") + "</span>") + "</div>";
v.itens.forEach(function (z) {
var A = n.cats[z.id] || { vis: true, op: 1 }, B = A.vis !== false && !w, C = A.op == null ? 1 : A.op;
r += '<div class="bf-lin' + (B ? "" : " bf-off") + '"><label class="bf-nome"><input type="checkbox" data-bf-vis="' + z.id + '"' + (B ? " checked" : "") + ' aria-label="Mostrar ' + f(z.rotulo) + '"> ' + f(z.rotulo) + '</label><span class="bf-n">' + z.n + "</span>" +
'<select data-bf-op="' + z.id + '" aria-label="Transparência de ' + f(z.rotulo) + '"' + (B ? "" : " disabled") + ">" +
l.OPACIDADES.map(function (D) { return '<option value="' + D + '"' + (Math.abs(D - C) < 0.01 ? " selected" : "") + ">" + Math.round(D * 100) + " %</option>"; }).join("") + "</select></div>";
});
r += "</div>";
});
r += '<p class="bf-nota bf-aviso">Plantas, cortes e folhas abertos seguem o que está escondido aqui. A escolha fica lembrada nesta vista.</p>';
r += '<div class="bf-pe"><button type="button" class="bf-bt" data-bf="tudo">Mostrar tudo</button>' +
'<span class="bf-leg">' + (o && o.on ? (o.fundo ? o.fundo + " peças esmaecidas" : "") + (o.fundo && o.ocultas ? " · " : "") + (o.ocultas ? o.ocultas + " ocultas" : "") : "Nada esmaecido nem oculto") + "</span></div>";
if (q && k.contains(q) && q.tagName === "SELECT" && k.getAttribute("data-bf-mexendo") === "1") return;
var s = k.scrollTop;
k.innerHTML = r;
k.scrollTop = s;
try { Array.prototype.forEach.call(k.querySelectorAll('[data-bf-meio="1"]'), function (v) { v.indeterminate = true; }); } catch (v) {}
try {
if (q && q.getAttribute) {
var t = q.getAttribute("data-bf-dvis") ? '[data-bf-dvis="' + q.getAttribute("data-bf-dvis") + '"]' : q.getAttribute("data-bf-cotas") ? "[data-bf-cotas]" : q.getAttribute("data-bf-disc") ? "[data-bf-disc]" : q.getAttribute("data-bf-esm") ? "[data-bf-esm]" : q.getAttribute("data-bf-vis") ? '[data-bf-vis="' + q.getAttribute("data-bf-vis") + '"]' : q.getAttribute("data-bf-op") ? '[data-bf-op="' + q.getAttribute("data-bf-op") + '"]' : "";
if (t) { var u = k.querySelector(t); if (u) u.focus(); }
}
} catch (v) {}
}
};
a.BimFocoUI = j;
if (typeof module !== "undefined" && module.exports) module.exports = j;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
