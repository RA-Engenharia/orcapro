/*RA:19b54b621f564c7676d8309106e50e77:0fe321a61b939f9447cfb1ba571f5e68*/
(function (a) {
"use strict";
function b(l, m, n) {
var o = document.createElement(l);
if (m) o.className = m;
if (n != null) o.textContent = n;
return o;
}
function c(l) {
return String(l == null ? "" : l).replace(/[&<>"]/g, function (m) {
return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[m];
});
}
function d(l, m, n) {
m = m && m < 20 ? 16 : (m > 28 ? 32 : 24);
if (typeof IconesBim !== "undefined" && IconesBim.get) { var o = IconesBim.get(l, m || 24, n); if (o) return o; }
if (typeof Icones !== "undefined" && Icones.get) {
var p = Icones.get(l, m || 24);
if (p) return p;
}
var q = m || 24;
return '<svg viewBox="0 0 16 16" width="' + q + '" height="' + q + '" fill="none" stroke="currentColor" aria-hidden="true"><path stroke-width="1" d="M2.5 2.5h11v11h-11z"/></svg>';
}
var e = {}, f = null;
function g(l, m, n) {
var o = a.IconesReais, p = o && o.doComando ? o.doComando(l, m) : "";
if (!p || e[p] || (n && n[p])) return null;
if (n) n[p] = 1;
var q = b("img", "rv-real ix27");
q.setAttribute("data-ic", l); q.setAttribute("data-real", p); q.setAttribute("width", "32"); q.setAttribute("height", "32");
q.alt = ""; q.draggable = false; q.decoding = "sync";
q.onerror = function () {
e[p] = 1;
if (f) return;
f = setTimeout(function () { f = null; k._fitaSig = null; try { k.pintarFita(); } catch (r) {} }, 60);
};
q.src = o.url(p);
return q;
}
function h() { return a.BimRibbon || null; }
function i() { return a.BimDisciplinas || null; }
function j() { return a.BimCmd || null; }
var k = {
_raiz: null,
_palco: null,
_opts: null,
_focoTravado: "",
_estado: { docs: [{ id: "3d", nome: "{3D}", ativo: true }], selecao: null, arvore: null, props: null },
montar: function (l, m) {
if (!l) return null;
if (this._raiz && this._raiz !== l) {
var n = this._raiz;
this.desmontar();
var o = n.contains && n.contains(l);
if (!o && n.parentNode) n.parentNode.removeChild(n);
}
this._opts = m = m || {};
var p = this;
var q = b("div", "bim-revit");
q.id = "bimpd";
q.setAttribute("data-rv-tema", m.tema === "escuro" ? "escuro" : "claro");
q.setAttribute("data-rv-desenho", this.temaDesenho());
this._raiz = q;
try { if (a.BimAparencia) a.BimAparencia.marcar(); } catch (J) {}
q.appendChild(this._titulo(m));
q.appendChild(this._abas());
q.appendChild(b("div", "rv-fita"));
var r = b("div", "rv-corpo");
var s = {}, t = {}, u = {};
["esq", "dir", "base", "topo"].forEach(function (J) {
var K = b("div", "rv-zona rv-zona-" + J + (J === "esq" ? " rv-lateral" : ""));
K.setAttribute("data-z", J); K.setAttribute("data-vazia", "1"); s[J] = K;
var L = b("div", "rv-borda rv-borda-" + J + (J === "esq" ? " rv-lat-aba" : ""));
L.setAttribute("data-z", J); L.setAttribute("data-n", "0"); t[J] = L;
var M = b("div", "rv-alca rv-alca-" + J + (J === "esq" ? " rv-alca-lat" : J === "dir" ? " rv-alca-dir" : " rv-alca-h"));
M.setAttribute("data-z", J); M.setAttribute("data-vazia", "1"); M.setAttribute("role", "separator"); M.tabIndex = 0;
M.setAttribute("aria-orientation", J === "esq" || J === "dir" ? "vertical" : "horizontal");
M.title = J === "esq" || J === "dir" ? "Arraste para alargar ou estreitar o painel (setas do teclado também)" : "Arraste para mudar a altura do painel (setas do teclado também)";
u[J] = M;
});
var v = this._lateral();
var w = b("div", "rv-direita rv-doca rv-ferr");
this._direita = w;
var x = b("div", "rv-doca rv-revest");
this._revest = x;
var y = b("div", "rv-doca rv-custo");
this._custo = y;
var z = b("div", "rv-guarda");
z.setAttribute("aria-hidden", "true");
z.appendChild(v.props); z.appendChild(v.nav); z.appendChild(w); z.appendChild(x); z.appendChild(y);
var A = b("div", "rv-flut");
var B = b("div", "rv-centro");
var C = b("div", "rv-area");
C.appendChild(this._docs());
var D = b("div", "rv-palco");
this._palco = D;
var E = b("div", "rv-disc-selo");
E.setAttribute("aria-hidden", "true");
D.appendChild(E);
C.appendChild(D);
C.appendChild(this._vistabar());
B.appendChild(t.topo); B.appendChild(s.topo); B.appendChild(u.topo);
B.appendChild(C);
B.appendChild(u.base); B.appendChild(s.base); B.appendChild(t.base);
r.appendChild(t.esq); r.appendChild(s.esq); r.appendChild(u.esq);
try { if (a.BimCaixaUI && a.BimCaixa) r.appendChild(a.BimCaixaUI.montar()); } catch (J) {}
r.appendChild(B);
r.appendChild(u.dir); r.appendChild(s.dir); r.appendChild(t.dir);
r.appendChild(A);
r.appendChild(z);
q.appendChild(r);
this._zonas = s;
q.appendChild(this._status());
try {
var F = +localStorage.getItem("orcapro:bim:escala-ui"); if (F >= 0.7 && F <= 1.3) q.style.setProperty("--rv-ui", String(F));
} catch (J) {}
try { if (localStorage.getItem("orcapro:bim:pele") === "revit") q.classList.add("bim-pele-revit"); } catch (J) {}
try {
var G = i(), H = h();
if (G && H && G.filtrando() && !G.temNaAba(H.abaAtiva(), G.atual(), true, H)) {
var I = G.abaInicial(G.atual(), H); if (I) H.irPara(I);
}
} catch (J) {}
this._aplicarDisc();
l.innerHTML = "";
l.appendChild(q);
this._doca = null;
if (a.BimDocaUI && a.BimDoca) {
this._doca = a.BimDocaUI.montar(q, {
zonas: s, bordas: t, alcas: u, corpo: r, centro: B, flutEl: A, guarda: z,
paineis: { props: { el: v.props }, nav: { el: v.nav }, ferr: { el: w },
revest: { el: x, abrir: function () { p.painelRevest(true); }, fechar: function () { if (a.BimRevestUI) a.BimRevestUI.fechar(); else p.painelRevest(false); } },
custo: { el: y, abrir: function () { p.painelCusto(true); }, fechar: function () { if (a.OrcVivoUI) a.OrcVivoUI.fechar(); else p.painelCusto(false); } } },
usuario: function () { try { return (a.Auth && Auth._usuario && (Auth._usuario._usuarioId || Auth._usuario.uid || Auth._usuario.email)) || ""; } catch (J) { return ""; } },
rotulo: function (J) {
if (J === "ferr") { var K = document.getElementById("bim-drawer-tit"); return (K && K.textContent && K.textContent.trim()) || "Ferramentas"; }
return "";
},
visivel: function (J) { return J === "ferr" ? q.getAttribute("data-rv-direita") === "1" : (J === "revest" || J === "custo" ? q.getAttribute("data-rv-" + J) === "1" : true); },
largFerr: function () { return p._dirLarg || 0; },
salvarLargFerr: function (J) {
p._dirLarg = J;
try { localStorage.setItem("orcapro:bim:direita-w:" + (p._dirChave || ""), String(J)); } catch (K) {}
},
status: function (J) { p.status(J); },
foco: function () { p.alternarFoco(); },
onLayout: function () { if (p._opts && typeof p._opts.onLayout === "function") p._opts.onLayout(); }
});
}
this.pintarFita();
this.pintarProps(null);
this.pintarArvore(m.arvore || null);
this._onKey = function (J) {
if (!p._raiz || !document.body.contains(p._raiz)) return;
var K = J.target || {};
var L = /^(INPUT|TEXTAREA|SELECT)$/.test(K.tagName || "") || K.isContentEditable;
if (L) return;
if (J.key === "F11" && !J.ctrlKey && !J.altKey && !J.metaKey) { p.alternarFoco(); J.preventDefault(); J.stopPropagation(); return; }
if (J.key === "F1" && J.ctrlKey && !J.altKey && !J.metaKey && p._doca) { p._doca.fitaRec(); J.preventDefault(); return; }
if (J.key === "Escape" && !p._focoTravado && p.focoAtivo()) { p.alternarFoco(false); J.preventDefault(); J.stopPropagation(); return; }
if (J.key === "Escape") { var M = j() && j().cancelar(); if (M) { p.pintarFita(); J.preventDefault(); } }
else if (J.key === "Enter" && !p._semRepetir && !(K.closest && K.closest(".modal-bg")) && !document.getElementById("modal-bg")) { var N = j(); if (N && N.ultimo()) { N.repetir(); p.pintarFita(); J.preventDefault(); } }
else if ((J.ctrlKey || J.metaKey) && !J.altKey && (J.key === "z" || J.key === "Z") && !J.shiftKey) { p.executar("desfazer"); J.preventDefault(); }
else if ((J.ctrlKey || J.metaKey) && !J.altKey && (J.key === "y" || J.key === "Y" || ((J.key === "z" || J.key === "Z") && J.shiftKey))) { p.executar("refazer"); J.preventDefault(); }
else if ((J.key === "g" || J.key === "G") && !J.ctrlKey && !J.altKey && !J.metaKey && h() && h().comando("grade")) {
var O = 0, P = function () { clearTimeout(O); a.removeEventListener("keydown", P, true); };
O = setTimeout(function () { P(); p.executar("grade"); }, 280); J.preventDefault();
a.addEventListener("keydown", P, true);
}
};
document.addEventListener("keydown", this._onKey);
if (typeof m.onPalco === "function") m.onPalco(D);
return { raiz: q, palco: D };
},
_ALTERNATIVA: {
"exportar-ifc": "Por enquanto: \"Enviar ao Revit\" leva o orçamento e o avanço para o plugin dentro do Revit.",
"porta": "Por enquanto: em \"Paginar alvenaria\" você lança o vão de porta e ele desconta o bloco fiada a fiada, com a verga.",
"janela": "Por enquanto: em \"Paginar alvenaria\" o vão de janela sai com verga, contraverga e o desconto de área.",
"cobertura": "Por enquanto: a cobertura entra pelo IFC importado.",
"combinar": "Por enquanto: use \"Tipos de parede\" e escolha o mesmo tipo nos dois.",
"plano-trabalho": "Por enquanto: a altura de referência vem do nível ativo, em Níveis.",
"graute": "Por enquanto: \"Paginar alvenaria\" já posiciona a cinta, a verga e a contraverga em canaleta — falta só o m³ de graute e o kg de aço.",
"aplicar-ambiente": "Por enquanto: escolha o tipo em \"Padrões prontos\" e ele vale para as paredes novas."
},
pele: function (l) {
if (l != null) {
try { localStorage.setItem("orcapro:bim:pele", l ? "revit" : "nova"); } catch (m) {}
if (this._raiz) this._raiz.classList.toggle("bim-pele-revit", !!l);
}
return !!(this._raiz && this._raiz.classList.contains("bim-pele-revit"));
},
ladoLateral: function (l) {
if (this._doca) return this._doca.ladoLateral(l);
return "esq";
},
organizarPaineis: function () {
if (this._doca) { this._doca.restaurar(); this._dirLarg = 0; }
return true;
},
doca: function () { return this._doca || null; },
_emBreve: function (l) {
var m = String(l.rotulo || "").split(String.fromCharCode(10)).join(" ");
var n = this._ALTERNATIVA[l.id] || "";
var o = "\"" + m + "\" ainda não está pronto — está no roteiro." + (n ? " " + n : "");
this.status(o);
if (typeof UI !== "undefined" && UI.toast) UI.toast(o, "aviso");
},
desmontar: function () {
if (this._onKey) { document.removeEventListener("keydown", this._onKey); this._onKey = null; }
if (this._fecharDisc) { document.removeEventListener("pointerdown", this._fecharDisc, true); document.removeEventListener("keydown", this._fecharDisc, true); this._fecharDisc = null; }
this._raiz = null; this._palco = null; this._revest = null; this._custo = null; this._btnSairFoco = null; this._focoMini = null;
try { if (this._roFita) this._roFita.disconnect(); } catch (l) {}
this._roFita = null; this._roFitaEl = null; this._fitaSig = null;
try { if (this._doca && a.BimDocaUI) a.BimDocaUI.desmontar(); } catch (l) {}
this._doca = null;
},
palco: function () { return this._palco; },
raiz: function () { return this._raiz; },
_janela: function (l) {
var m = this, n = b("div", "rv-janela"), o = document;
var p = b("button"); p.type = "button"; p.setAttribute("data-rv-jan", "cheia");
function q() {
var s = !!o.fullscreenElement || !!(m._raiz && m._raiz.getAttribute("data-rv-cheia") === "1"), t = s ? "Restaurar o tamanho da janela" : "Tela cheia";
p.title = t; p.setAttribute("aria-label", t); p.setAttribute("aria-pressed", s ? "true" : "false"); p.innerHTML = d(s ? "restaurar" : "expandir", 16);
}
p.onclick = function () {
function s() { m.telaCheia(); q(); }
if (m._raiz && m._raiz.getAttribute("data-rv-cheia") === "1") return s();
try {
if (o.fullscreenElement) { o.exitFullscreen(); return; }
var t = o.documentElement.requestFullscreen ? o.documentElement.requestFullscreen() : null;
if (!t) return s();
if (t.then) t.then(null, s);
} catch (u) { s(); }
};
this._pintarCheia = q;
if (!this._ouveCheia) { this._ouveCheia = true; o.addEventListener("fullscreenchange", function () { if (m._pintarCheia) m._pintarCheia(); }); }
q(); n.appendChild(p);
if (typeof l.onSair === "function") {
var r = b("button"); r.type = "button"; r.setAttribute("data-rv-jan", "fechar"); r.title = "Fechar o modelador e voltar ao OrçaPRO"; r.setAttribute("aria-label", r.title);
r.innerHTML = d("fechar", 16); r.onclick = function () { l.onSair(); };
n.appendChild(r);
}
return n;
},
_titulo: function (l) {
var m = this;
var n = b("div", "rv-titulo");
if (typeof IconesBim !== "undefined" && IconesBim.marca) {
var o = b("span", "rv-marca"); o.title = "NativBIM"; o.innerHTML = IconesBim.marca(20);
n.appendChild(o);
}
if (typeof l.onSair === "function") {
var p = b("button", "rv-sair");
p.type = "button"; p.title = "Voltar ao OrçaPRO (os módulos de orçamento, obras, financeiro…)";
p.innerHTML = d("voltar", 14) + "<span>OrçaPRO</span>";
p.onclick = function () { l.onSair(); };
n.appendChild(p);
}
var q = b("div", "rv-qat");
[
{ id: "salvar-modelo", ico: "salvar", dica: "Salvar no projeto" },
{ id: "abrir-ifc", ico: "abrir", dica: "Abrir modelo IFC" },
{ id: "desfazer", ico: "voltar", dica: "Desfazer (Ctrl+Z)" },
{ id: "refazer", ico: "avancar", dica: "Refazer (Ctrl+Y)" },
{ id: "foto", ico: "camera", dica: "Foto da vista" }
].forEach(function (B) {
var C = b("button");
C.type = "button"; C.title = B.dica; C.setAttribute("aria-label", B.dica);
C.setAttribute("data-rv-qat", B.id);
C.innerHTML = d(B.ico, 16, B.id);
C.onclick = function () { m.executar(B.id); };
q.appendChild(C);
});
if (typeof l.onPranchas === "function") {
var r = b("button", "rv-tacao rv-qat-pranchas");
r.type = "button"; r.id = "bim-btn-pranchas"; r.setAttribute("data-rv-qat", "pranchas");
r.title = "Pranchas do projeto: abrir as folhas, Gerar pranchas (o jogo do modelo num clique, com o carimbo do escritório), nova folha e PDF em lote";
r.setAttribute("aria-label", "Pranchas");
r.innerHTML = d("prancha", 14) + '<span class="rv-tacao-rot">Pranchas</span>';
r.onclick = function () { l.onPranchas(); };
q.appendChild(r);
}
if (typeof l.onCena === "function") {
var s = b("button", "rv-tacao rv-qat-cena");
s.type = "button"; s.id = "bim-btn-cena"; s.setAttribute("data-rv-qat", "cena");
s.title = "NativBIM Cena: apresente o projeto ao vivo — arraste móveis e árvores, troque materiais, escolha hora e estação, ligue as luzes, salve câmeras e exporte a imagem";
s.setAttribute("aria-label", "NativBIM Cena");
s.innerHTML = d("apresentar", 14) + '<span class="rv-tacao-rot">NativBIM Cena</span>';
s.onclick = function () { l.onCena(); };
q.appendChild(s);
}
if (typeof l.onPranchaViva === "function") {
var t = b("button", "rv-tacao rv-qat-pranchas rv-qat-pviva");
t.type = "button"; t.id = "bim-btn-pviva"; t.setAttribute("data-rv-qat", "pranchaviva");
t.title = "Prancha Viva: toque num ponto da prancha e o 3D abre ali — corte na cota, disciplinas, medir, a peça com o orçamento; e o link para o celular";
t.setAttribute("aria-label", "Prancha Viva");
t.innerHTML = d("prancha", 14, "pranchaviva") + '<span class="rv-tacao-rot">Prancha Viva</span>';
t.onclick = function () { l.onPranchaViva(); };
q.appendChild(t);
}
n.appendChild(q);
var u = b("div", "rv-titulo-nome");
if (l.obras && l.obras.length) {
var v = b("select", "rv-obra");
v.setAttribute("data-gacao", "bim-troca-obra");
v.title = "Obra (o cronograma 4D e o que fica guardado no BIM são dela)";
var w = b("option", null, "— sem obra (sequência padrão) —"); w.value = ""; v.appendChild(w);
l.obras.forEach(function (B) { var C = b("option", null, B.nome); C.value = B.id; if (B.id === l.obraSel) C.selected = true; v.appendChild(C); });
u.appendChild(v);
u.appendChild(b("span", "rv-titulo-app", "— NativBIM"));
} else {
u.textContent = (l.arquivo ? l.arquivo + " — " : "") + "NativBIM";
}
n.appendChild(u);
var x = b("div", "rv-qat");
if (l.acoes && l.acoes.length) {
var y = b("div", "rv-titulo-acoes");
l.acoes.forEach(function (B) {
var C = b("button", "rv-tacao" + (B.primario ? " rv-tacao-pri" : ""));
C.type = "button";
if (B.id) C.id = B.id;
if (B.gacao) C.setAttribute("data-gacao", B.gacao);
C.title = B.dica || B.rotulo || "";
C.setAttribute("aria-label", B.rotulo || B.dica || "");
C.innerHTML = (B.primario && typeof Icones !== "undefined" ? Icones.get(B.ico || "quadrado", 16) : d(B.ico || "quadrado", 14)) + '<span class="rv-tacao-rot">' + c(B.rotulo || "") + "</span>";
y.appendChild(C);
});
x.appendChild(y);
}
var z = b("button", "rv-qat-paineis");
z.type = "button"; z.setAttribute("data-rv-qat", "paineis"); z.title = "Painéis e layouts: arraste qualquer painel pela barra de título para encaixar onde quiser, ou recolha";
z.setAttribute("aria-label", "Painéis e layouts"); z.setAttribute("aria-haspopup", "menu");
z.innerHTML = d("camadas", 15);
z.onclick = function () { m.menuPaineis(z); };
x.appendChild(z);
var A = b("button");
A.type = "button"; A.title = "Alternar tema claro/escuro"; A.className = "rv-bt-tema";
A.innerHTML = d("tema", 15);
A.onclick = function () { m.trocarTema(); };
x.appendChild(A);
n.appendChild(x);
n.appendChild(this._janela(l));
return n;
},
_abas: function () {
var l = this, m = h();
var n = b("div", "rv-abas");
n.setAttribute("role", "tablist");
if (!m) return n;
var o = b("div", "rv-abas-lista");
this._listaAbas(m).forEach(function (q) { o.appendChild(l._botaoAba(q)); });
n.appendChild(o);
this._assinAbas = this._assinaturaAbas(this._listaAbas(m));
if (i()) n.appendChild(this._seletorDisc());
var p = b("button", "rv-fita-pin");
p.type = "button"; p.setAttribute("aria-label", "Recolher a fita"); p.setAttribute("aria-pressed", "false");
p.innerHTML = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 15l6-6 6 6"/></svg>';
p.title = "Recolher a fita (só as abas; clique numa aba para abrir por cima do 3D) — Ctrl+F1";
n.appendChild(p);
n.appendChild(this._rapidos());
return n;
},
_menuMaisBarra: function (l, m) {
var n = m("span", "rv-vb-mais"), o = m("button", "rv-vb rv-vb-mais-bt"), p = m("div", "rv-vb-mais-menu");
o.type = "button"; o.setAttribute("data-rv-vb", "mais"); o.setAttribute("aria-haspopup", "menu"); o.setAttribute("aria-expanded", "false");
o.title = "Mais: abrir e fechar portas, apresentar a reforma, sincronizar com o Twinmotion";
o.innerHTML = d("mais", 14) + "<span>Mais</span><span class=\"rv-cmd-seta\" aria-hidden=\"true\">▾</span>";
p.setAttribute("role", "menu"); p.hidden = true;
l.forEach(function (w) { p.appendChild(w); });
n.appendChild(o); n.appendChild(p);
function q() { return l.some(function (w) { return !w.hidden; }); }
function r() { var w = !q(); if (n.hidden !== w) n.hidden = w; if (w && !p.hidden) s(); }
function s() { if (!p.hidden) p.hidden = true; if (o.getAttribute("aria-expanded") !== "false") o.setAttribute("aria-expanded", "false"); document.removeEventListener("pointerdown", t, true); document.removeEventListener("keydown", v, true); a.removeEventListener("resize", s); }
function t(w) { if (!n.contains(w.target)) s(); }
function u() { return [].filter.call(p.querySelectorAll("button"), function (w) { return !w.disabled && w.getClientRects().length > 0; }); }
function v(w) {
if (w.key === "Escape") { s(); try { o.focus(); } catch (B) {} return; }
if (w.key === "ArrowDown" || w.key === "ArrowUp" || w.key === "Home" || w.key === "End") {
var x = u(); if (!x.length) return;
var y = x.indexOf(document.activeElement), z = x.length;
var A = w.key === "Home" ? 0 : w.key === "End" ? z - 1 : w.key === "ArrowDown" ? (y + 1) % z : (y <= 0 ? z - 1 : y - 1);
try { x[A].focus(); } catch (B) {}
w.preventDefault();
}
}
o.onclick = function () {
if (!p.hidden) { s(); return; }
p.hidden = false; o.setAttribute("aria-expanded", "true");
[].forEach.call(p.querySelectorAll("button"), function (C) { C.setAttribute("role", "menuitem"); });
[].forEach.call(p.children, function (C) { C.setAttribute("role", "group"); });
var w = k._zoomDe(o), x = o.getBoundingClientRect(), y = a.innerHeight || document.documentElement.clientHeight;
p.style.position = "fixed"; p.style.left = (Math.max(8, Math.round(x.left)) / w) + "px"; p.style.bottom = (Math.round(y - x.top + 4) / w) + "px"; p.style.top = "auto";
var z = p.getBoundingClientRect(), A = a.innerWidth || document.documentElement.clientWidth;
if (z.right > A - 8) p.style.left = (Math.max(8, Math.round(x.left - (z.right - (A - 8)))) / w) + "px";
document.addEventListener("pointerdown", t, true); document.addEventListener("keydown", v, true); a.addEventListener("resize", s);
var B = u()[0]; if (B) { try { B.focus(); } catch (C) {} }
};
p.addEventListener("click", function (w) { var x = w.target && w.target.closest ? w.target.closest("button") : null; if (x && x.getAttribute("data-pt") !== "modo") setTimeout(s, 0); });
try { if (a.MutationObserver) new a.MutationObserver(function (w) { if (w.some(function (x) { return x.target !== p; })) r(); }).observe(p, { attributes: true, subtree: true, attributeFilter: ["hidden"] }); } catch (w) {}
r();
return n;
},
_ABA_CURTA: { "Metálica & Mecânica": "Metálica", "Carpintaria & Marcenaria": "Marcenaria", "Modelar volume": "Volume", "Massa e terreno": "Terreno", "Instalações hidrossanitárias": "Hidrossanitário" },
_listaAbas: function (l) { return l.abasVisiveis ? l.abasVisiveis() : l.abas(); },
_assinaturaAbas: function (l) { return l.map(function (m) { return m.id + "=" + m.rotulo; }).join("|"); },
_pontoAba: function (l) { var m = i(); return m && m.pontoAba ? m.pontoAba(l) : ""; },
_pontoDoc: function (l) {
try {
var m = i(), n = a.BimModeloVista, o = a.BimVistasDisc, p = n && n.estado ? n.estado() : null; l = String(l || "");
if (!m || !m.pontoVista || !p || !/^(d2|pl)/.test(l)) return "";
var q = p.vistas[l];
return m.pontoVista(q ? { kit: o ? o.kitDaVista(l, q) : "", tipo: q.tipo, disciplina: q.disciplina } : { disciplina: "arquitetura" });
} catch (r) { return ""; }
},
_botaoAba: function (l) {
var m = this, n = h();
var o = k._ABA_CURTA[l.rotulo];
var p = b("button", "rv-aba" + (l.id === "arquivo" ? " rv-aba-arquivo" : ""), o || l.rotulo);
if (o) { p.title = l.rotulo; p.setAttribute("aria-label", l.rotulo); }
p.type = "button";
p.setAttribute("role", "tab");
p.setAttribute("data-rv-aba", l.id);
var q = this._pontoAba(l.id); if (q) p.setAttribute("data-nb-disc", q);
p.setAttribute("aria-selected", l.id === n.abaAtiva() ? "true" : "false");
p.onclick = function () {
try { if (a.BimFita && a.BimFita.abaManual) a.BimFita.abaManual(); } catch (r) {}
n.irPara(l.id);
try { if (a.BimInstUI && a.BimInstUI.aoTrocarAba) a.BimInstUI.aoTrocarAba(l.id); } catch (r) {}
m._raiz.querySelectorAll("[data-rv-aba]").forEach(function (r) {
r.setAttribute("aria-selected", r.getAttribute("data-rv-aba") === l.id ? "true" : "false");
});
m.pintarFita();
};
return p;
},
_sincAbas: function () {
var l = this, m = h();
if (!this._raiz || !m) return;
var n = this._raiz.querySelector(".rv-abas-lista") || this._raiz.querySelector(".rv-abas");
if (!n) return;
var o = this._listaAbas(m);
if (o.length && !o.some(function (s) { return s.id === m.abaAtiva(); })) {
var p = i(), q = p ? p.abaInicial(p.atual(), m) : null;
m.irPara(q || o[0].id);
}
var r = this._assinaturaAbas(o);
if (r === this._assinAbas) {
n.querySelectorAll("[data-rv-aba]").forEach(function (s) { s.setAttribute("aria-selected", s.getAttribute("data-rv-aba") === m.abaAtiva() ? "true" : "false"); });
return;
}
this._assinAbas = r;
n.querySelectorAll("[data-rv-aba]").forEach(function (s) { s.parentNode.removeChild(s); });
o.forEach(function (s) { n.appendChild(l._botaoAba(s)); });
},
_seletorDisc: function () {
var l = this, m = b("button", "rv-disc-sel");
m.type = "button";
m.setAttribute("data-rv-disc-sel", "1");
m.setAttribute("aria-haspopup", "menu");
m.setAttribute("aria-expanded", "false");
m.innerHTML = '<span class="rv-disc-ponto" aria-hidden="true"></span><span class="rv-disc-nome"></span><span class="rv-disc-seta" aria-hidden="true">▾</span>';
m.onclick = function (n) { if (n) n.stopPropagation(); l.menuDisciplina(); };
return m;
},
menuDisciplina: function (l) {
var m = this, n = i(), o = this._raiz;
if (!o || !n) return false;
var p = o.querySelector(".rv-disc-menu"), q = o.querySelector("[data-rv-disc-sel]");
if (p || l === false) {
if (p) p.parentNode.removeChild(p);
if (q) q.setAttribute("aria-expanded", "false");
if (this._fecharDisc) { document.removeEventListener("pointerdown", this._fecharDisc, true); document.removeEventListener("keydown", this._fecharDisc, true); this._fecharDisc = null; }
if (p || l === false) return false;
}
var r = n.atual(), s = b("div", "rv-disc-menu");
s.setAttribute("role", "menu");
s.setAttribute("aria-label", "Disciplina da modelagem");
n.lista().forEach(function (w) {
if (n.oculta && n.oculta(w.id)) return;
var x = n.trancada(w.id);
var y = b("button", "rv-disc-op");
y.type = "button";
y.setAttribute("role", "menuitemradio");
y.setAttribute("aria-checked", w.id === r ? "true" : "false");
y.setAttribute("data-rv-disc-op", w.id);
if (x) y.setAttribute("data-rv-disc-trancada", "1");
y.title = x ? "Disponível no NativBIM " + w.nome : w.descricao;
y.innerHTML = '<span class="rv-disc-ponto" aria-hidden="true" style="background:' + c(w.cor) + '"></span>' +
'<span class="rv-disc-op-nome">' + c(w.nome) + "</span>" +
(x ? '<span class="rv-disc-cadeado" aria-label="trancada">' + d("cadeado", 13) + "</span>" : "");
y.onclick = function () { m.menuDisciplina(false); m.escolherDisciplina(w.id); };
s.appendChild(y);
});
o.appendChild(s);
if (q) {
var t = o.getBoundingClientRect(), u = q.getBoundingClientRect();
s.style.left = Math.max(4, Math.min(u.left - t.left, t.width - s.offsetWidth - 6)) + "px";
s.style.top = (u.bottom - t.top + 2) + "px";
q.setAttribute("aria-expanded", "true");
}
var v = s.querySelector('[aria-checked="true"]') || s.querySelector("button");
try { if (v) v.focus(); } catch (w) {}
this._fecharDisc = function (w) {
if (w.type === "keydown") {
if (w.key === "Escape") { w.stopPropagation(); w.preventDefault(); m.menuDisciplina(false); try { if (q) q.focus(); } catch (A) {} }
else if (w.key === "ArrowDown" || w.key === "ArrowUp") {
var x = [].slice.call(s.querySelectorAll("button")), y = x.indexOf(document.activeElement);
var z = w.key === "ArrowDown" ? (y + 1) % x.length : (y - 1 + x.length) % x.length;
if (x[z]) x[z].focus(); w.preventDefault();
}
return;
}
if (!s.contains(w.target) && !(q && q.contains(w.target))) m.menuDisciplina(false);
};
document.addEventListener("pointerdown", this._fecharDisc, true);
document.addEventListener("keydown", this._fecharDisc, true);
return true;
},
escolherDisciplina: function (l) {
var m = i(), n = h();
if (!m) return { ok: false, motivo: "sem disciplinas" };
var o = m.escolher(l);
if (!o.ok) {
if (o.trancada) {
var p = a.Modela;
if (l === "marmoraria" && a.MarmorariaUI && a.MarmModulo) { try { MarmorariaUI.oferta(MarmModulo.guarda("disciplina")); } catch (s) {} }
else if (p && typeof p.oferta === "function") { try { p.oferta(l); } catch (s) {} }
else { this.status(o.motivo); try { if (a.UI && UI.toast) UI.toast(o.motivo, "aviso"); } catch (s) {} }
}
return o;
}
if (n && o.mudou) {
var q = m.abaInicial(l, n);
if (q) n.irPara(q);
}
this._aplicarDisc();
this.pintarFita();
try { if (a.BimFocoUI && a.BimFocoUI.daFita) a.BimFocoUI.daFita(l); } catch (s) {}
var r = ""; try { r = a.BimFocoUI ? a.BimFocoUI.frase() : ""; } catch (s) {}
this.status("Disciplina: " + m.get(l).nome + (l === m.PADRAO ? " — a fita inteira." : " — só as ferramentas dela e as comuns.") + (r ? " " + r : ""));
return o;
},
disciplina: function () { var l = i(); return l ? l.atual() : "completo"; },
_aplicarDisc: function () {
var l = this._raiz, m = i();
if (!l || !m) return;
var n = m.atual(), o = l.getAttribute("data-rv-tema") === "escuro" ? "escuro" : "claro";
var p = m.cores(n, o), q = m.selo(n), r = m.get(n);
l.setAttribute("data-rv-disc", n);
if (n !== m.PADRAO) l.setAttribute("data-rv-disc-on", "1"); else l.removeAttribute("data-rv-disc-on");
l.style.setProperty("--rv-disc", p.cor);
l.style.setProperty("--rv-disc-texto", p.texto);
l.style.setProperty("--rv-disc-acento", p.acento);
var s = l.querySelector("[data-rv-disc-sel]");
if (s) {
var t = s.querySelector(".rv-disc-nome");
if (t) t.textContent = r.curto;
s.title = "Disciplina: " + r.nome + " — trocar (a fita mostra só as ferramentas da disciplina e as comuns)";
s.setAttribute("aria-label", "Disciplina: " + r.nome);
}
var u = l.querySelector(".rv-disc-selo");
if (u) { u.textContent = q.texto; u.setAttribute("data-rv-disc-selo", n); }
try { if (a.BimFocoUI) a.BimFocoUI.sincronizar(); } catch (v) {}
try { if (a.BimCaixaUI) a.BimCaixaUI.sincronizar(); } catch (v) {}
},
_RAPIDOS: [
{ id: "abrir-ifc", rot: "+ IFC", ico: "abrir", pri: true },
{ id: "arquivo-obra", rot: "Arquivo da obra", ico: "pasta" },
{ sep: true },
{ id: "orbita", rot: "Órbita", ico: "ciclo" },
{ id: "voo", rot: "Voo", ico: "voo" },
{ id: "home", rot: "Enquadrar", ico: "casa" },
{ id: "mesa", rot: "Mesa", ico: "cadeado" },
{ id: "ultra", rot: "Ultra", ico: "estrela" }
],
_rapidos: function () {
var l = this, m = b("div", "rv-abas-dir");
this._RAPIDOS.forEach(function (n) {
if (n.sep) { m.appendChild(b("span", "rv-rap-sep")); return; }
var o = b("button", "rv-rap" + (n.pri ? " rv-rap-pri" : ""));
o.type = "button";
o.setAttribute("data-rv-rap", n.id);
o.innerHTML = d(n.ico, 14) + '<span class="rv-rap-rot">' + c(n.rot) + "</span>";
o.onclick = function () { l.executar(n.id); };
m.appendChild(o);
});
return m;
},
_pintarRapidos: function () {
var l = h();
if (!this._raiz || !l) return;
var m = l.ativo("voo");
this._raiz.querySelectorAll("[data-rv-rap]").forEach(function (n) {
var o = n.getAttribute("data-rv-rap"), p = l.comando(o), q = l.disponibilidade(o);
var r = p ? String(p.rotulo || "").split("\n").join(" ") : o;
n.disabled = !q.ok;
n.title = q.ok ? ((p && p.dica) || r) : (q.motivo || r);
var s = o === "orbita" ? (q.ok && !m) : l.ativo(o);
if (o === "orbita" || (p && p.tipo === "alterna")) n.setAttribute("aria-pressed", s ? "true" : "false");
});
},
_tamanhos: function (l) {
var m = l.length, n = [], o = 0, p = 0;
l.forEach(function (q) { if (q.grande) p++; });
l.forEach(function (q) {
var r = !!q.grande;
if (m > 3 && r) { r = o < 2; o++; }
n.push(r);
});
if (m <= 2 && !p) n = l.map(function () { return true; });
return n;
},
_linhasRotulo: function (l, m) {
var n = String(l == null ? "" : l).replace(/\s+/g, " ").trim().replace(/- /g, "-");
n = n.replace("Planifi-cação", "Planificação").replace("Contra-ventamento", "Contraventamento");
var o = String(l == null ? "" : l).split("\n").map(function (w) { return w.trim(); }).filter(Boolean);
if (!m) return [n];
if (o.length === 2 && o[0].length <= 15 && o[1].length <= 15) return o;
if (n.length <= 11 || n.indexOf(" ") < 0) return [n];
var p = n.split(" "), q = 1, r = 1e9;
for (var s = 1; s < p.length; s++) {
var t = p.slice(0, s).join(" ").length, u = p.slice(s).join(" ").length, v = Math.max(t, u);
if (v < r) { r = v; q = s; }
}
return [p.slice(0, q).join(" "), p.slice(q).join(" ")];
},
pintarFita: function () {
var l = this, m = h();
if (!this._raiz || !m) return;
var n = this._raiz.querySelector(".rv-fita");
if (!n) return;
try { if (a.BimFita && a.BimFita.antesDePintar) a.BimFita.antesDePintar(); } catch (w) {}
try { if (a.BimBarraOpcoes && a.BimBarraOpcoes.lugar) a.BimBarraOpcoes.lugar(); } catch (w) {}
this._sincAbas();
var o = m.abaAtiva() === "modificar" ? "edit" : this._pontoAba(m.abaAtiva());
if ((n.getAttribute("data-nb-disc") || "") !== o) { if (o) n.setAttribute("data-nb-disc", o); else n.removeAttribute("data-nb-disc"); }
if (a.BimGrafico) a.BimGrafico.marcarAba(this._raiz, a.BimFita && a.BimFita.abaBase ? a.BimFita.abaBase() : m.abaAtiva());
this._pintarRapidos();
try { if (a.BimCaixaUI) a.BimCaixaUI.sincronizar(); } catch (w) {}
try { if (a.BIM && a.BIM.linhasContorno && m.comando("contorno-linhas")) { var p = !!a.BIM.linhasContorno(); if (m.ativo("contorno-linhas") !== p) m.setAtivo("contorno-linhas", p); } } catch (w) {}
var q = m.render();
if (!q) {
this._limparFita(n); n.__rvSig = null; this._fitaSig = null;
if (this._abaDaFita !== m.abaAtiva()) { this._abaDaFita = m.abaAtiva(); try { n.scrollLeft = 0; } catch (w) {} }
return;
}
try {
var r = a.Gestao && a.Gestao._bimVxEst ? a.Gestao._bimVxEst() : null;
if ((m.abaAtiva() === "vista" || m.abaAtiva() === "folhas") && r && /^fl-/.test(String(r.ativa || ""))) {
var s = { "Folhas": 1, "Composição da folha": 1, "Desenho na folha": 2, "Exportar": 3 };
var t = {}; for (var u in q) if (Object.prototype.hasOwnProperty.call(q, u)) t[u] = q[u];
t.paineis = q.paineis.map(function (w, x) { return { p: w, i: x }; }).sort(function (w, x) { return ((s[w.p.nome] || 99) - (s[x.p.nome] || 99)) || (w.i - x.i); }).map(function (w) { return w.p; }); q = t;
}
} catch (w) {}
q = this._comSelecionar(q, m.abaAtiva());
var v = null;
try { v = this._fitaAssinatura(q); } catch (w) { v = null; }
if (v && v === this._fitaSig && n.__rvSig === v && n.querySelector(".rv-painel")) {
this._fitaPulos = (this._fitaPulos || 0) + 1;
try { if (n.clientWidth !== this._fitaLarg || (n.offsetParent !== null) !== this._fitaVis || this._zoomDe(n) !== this._fitaZoom) this._ajustarFita(); } catch (w) {}
return;
}
this._limparFita(n);
n.__rvSig = null;
if (this._abaDaFita !== m.abaAtiva()) { this._abaDaFita = m.abaAtiva(); try { n.scrollLeft = 0; } catch (w) {} }
this._fitaPinturas = (this._fitaPinturas || 0) + 1;
q.paineis.forEach(function (w) {
var x = b("div", "rv-painel");
var y = b("div", "rv-painel-corpo");
var z = null;
var A = l._tamanhos(w.comandos), B = null, C = "", D = {};
try { B = a.BimFita && a.BimFita.tamanhos ? a.BimFita.tamanhos(m.abaAtiva(), w) : null; } catch (E) { B = null; }
if (B && B.some(function (E) { return E === "m" || E === "i"; })) x.setAttribute("data-rv-grade", "1");
if (a.BimFita && w.nome === a.BimFita.FIXO) x.setAttribute("data-rv-fixo", "1");
w.comandos.forEach(function (E, F) {
var G = B ? B[F] : (A[F] ? "g" : "p"), H = G === "g";
var I = b("button", "rv-cmd" + (H ? "" : G === "m" ? " rv-cmd-m" : " rv-cmd-sm" + (G === "i" ? " rv-cmd-i" : "")));
I.type = "button";
I.setAttribute("data-rv-cmd", E.id);
I.disabled = !E.habilitado && !E.emBreve;
if (I.disabled && E.motivo) I.setAttribute("data-motivo", E.motivo);
if (E.emBreve) I.setAttribute("data-rv-embreve", "1");
var J = "";
try { J = a.BimFita && a.BimFita.tecla ? a.BimFita.tecla(E.id) : ""; } catch (P) { J = ""; }
I.title = (E.habilitado ? E.dica : (E.motivo || E.dica)) + (J && String(E.dica || "").indexOf("(" + J + ")") < 0 && String(E.dica || "").indexOf("atalho " + J) < 0 ? " (atalho " + J + ")" : "");
I.setAttribute("aria-label", String(E.rotulo || "").split("\n").join(" "));
if (E.tipo === "alterna") I.setAttribute("aria-pressed", E.ativo ? "true" : "false");
var K = b("span", "rv-cmd-ico");
var L = (a.Icones && a.Icones.deComando) ? a.Icones.deComando(E.id, E.icone) : E.icone, M = H ? g(L, E.id, D) : null;
if (M) { K.className += " rv-ico-real"; K.appendChild(M); }
else K.innerHTML = d(L, H ? 32 : G === "m" ? 24 : 16, E.id);
I.appendChild(K);
var N = b("span", "rv-cmd-rot");
l._linhasRotulo(E.rotulo, H).forEach(function (P) { N.appendChild(b("span", null, P)); });
if (E.tipo === "menu") { var O = N.lastChild; if (O) O.appendChild(b("span", "rv-cmd-seta", "▾")); else N.appendChild(b("span", "rv-cmd-seta", "▾")); }
I.appendChild(N);
if (E.pro) I.appendChild(b("span", "rv-cmd-pro", "PRO"));
I.onclick = function () {
if (E.emBreve) { l._emBreve(E); return; }
l.executar(E.id);
};
if (H) {
y.appendChild(I);
} else {
if (!z || C !== G || z.childNodes.length >= (G === "m" ? 2 : 3)) { z = b("div", "rv-col" + (G === "m" ? " rv-col-m" : "")); y.appendChild(z); C = G; }
z.appendChild(I);
}
});
x.appendChild(y);
x.appendChild(b("div", "rv-painel-nome", String(w.nome).replace(/^Elétrica · /, "")));
x.setAttribute("data-ord", String(n.children.length));
n.appendChild(x);
});
n.__rvSig = v; this._fitaSig = v;
this._ajustarFita();
},
_limparFita: function (l) {
[].slice.call(l.childNodes).forEach(function (m) { if (!(m.classList && m.classList.contains("bbo"))) l.removeChild(m); });
},
_comSelecionar: function (l, m) {
var n = null; if (m === "arquivo") return l;
try { n = a.BimFita && a.BimFita.painelSelecionar ? a.BimFita.painelSelecionar() : null; } catch (q) { n = null; }
if (!n) return l;
var o = {}; for (var p in l) if (Object.prototype.hasOwnProperty.call(l, p)) o[p] = l[p];
o.paineis = m === "modificar" ? l.paineis.map(function (q) { return q.nome === "Selecionar" ? n : q; }) : [n].concat(l.paineis);
return o;
},
_fitaAssinatura: function (l) {
var m = a.BimFita, n = [], o = "", p = "";
l.paineis.forEach(function (r) { r.comandos.forEach(function (s) { var t = ""; try { t = m && m.tecla ? m.tecla(s.id) : ""; } catch (u) { t = ""; } n.push(t || ""); }); });
try { o = a.BimInstTipos && a.BimInstTipos.atalhos ? JSON.stringify(a.BimInstTipos.atalhos()) : ""; } catch (r) { o = "?"; }
try { p = a.localStorage ? String(a.localStorage.getItem("orcapro:bim:fita-mais")) : ""; } catch (r) { p = "?"; }
var q = typeof Icones !== "undefined" && Icones.get ? 1 : 0;
return JSON.stringify([l, n, o, p, q, (this._raiz && this._raiz.getAttribute("data-rv-foco")) || "", a.BimFita && a.BimFita._ferr ? 1 : 0]);
},
_ajustarFita: function () {
var l = this, m = this._raiz, n = m && m.querySelector(".rv-fita");
if (!n) return;
var o = this._painelAberto || null;
this._abrirPainelFita(null, false);
var p = n.querySelector(".rv-fita-mais");
if (p) {
var q = [].slice.call(p.querySelectorAll(".rv-fita-mais-corpo > .rv-painel"));
q.forEach(function (ia) {
[].forEach.call(ia.querySelectorAll(".rv-cmd"), function (la) { try { delete la.scrollIntoView; } catch (ma) {} });
var ja = +ia.getAttribute("data-ord"), ka = null;
[].forEach.call(n.children, function (la) { if (!ka && la !== p && la.getAttribute && la.getAttribute("data-ord") != null && +la.getAttribute("data-ord") > ja) ka = la; });
n.insertBefore(ia, ka || p);
});
n.removeChild(p);
}
[].forEach.call(n.querySelectorAll(".rv-painel[data-rv-icones]"), function (ia) { ia.removeAttribute("data-rv-icones"); });
[].forEach.call(n.querySelectorAll(".rv-painel[data-rv-encolhido]"), function (ia) { l._encolherPainel(ia, false); });
var r = this._saiAreaTransf === true; this._saiAreaTransf = false;
if (!r) [].forEach.call(n.querySelectorAll(".rv-painel[data-rv-sai-sel]"), function (ia) { ia.removeAttribute("data-rv-sai-sel"); ia.style.display = ""; });
m.removeAttribute("data-rv-recolhe");
var s = n.clientWidth;
this._fitaLarg = s; this._fitaVis = n.offsetParent !== null; this._fitaZoom = this._zoomDe(n);
this._vigiarFita(n);
try { if (a.localStorage && a.localStorage.getItem("orcapro:bim:fita-mais") === "0") return; } catch (ia) {}
if (!s || n.offsetParent === null || n.scrollWidth <= s + 1 || m.getAttribute("data-rv-foco") === "1") return;
var t = null;
try {
var u = a.localStorage ? String(a.localStorage.getItem("orcapro:bim:fita-icones")) : "";
t = n.__rvSig ? [n.__rvSig, s, this._fitaZoom, m.getAttribute("data-fx-ctx") || "", a.BimRibbon && a.BimRibbon.abaAtiva ? a.BimRibbon.abaAtiva() : "", u, r ? 1 : 0, this._largOpcoes(n)].join("\u0001") : null;
} catch (ia) { t = null; }
var v = t && !this._ajusteLento && this._ajMemo ? this._ajMemo[t] : null;
if (v) {
this._ajMemoUsos = (this._ajMemoUsos || 0) + 1;
if (this._reporFita(n, m, v, s, o)) return;
delete this._ajMemo[t]; this._ajMemoFalhas = (this._ajMemoFalhas || 0) + 1;
this._ajustarFita(); return;
}
var w = this._novoMais(), x = w.mais, y = w.rec, z = w.corpo;
n.appendChild(x);
var A = function () {
if (!t || l._ajusteLento) return;
try {
var ia = l._ajMemo || (l._ajMemo = {}), ja = Object.keys(ia); if (ja.length > 40) delete ia[ja[0]];
ia[t] = { cabe: n.scrollWidth <= s + 1, ps: [].map.call(n.querySelectorAll(".rv-painel[data-ord]"), function (ka) {
return { o: ka.getAttribute("data-ord"), m: !!(ka.parentNode && ka.parentNode.classList && ka.parentNode.classList.contains("rv-fita-mais-corpo")), e: ka.hasAttribute("data-rv-encolhido"), i: ka.hasAttribute("data-rv-icones"), s: ka.hasAttribute("data-rv-sai-sel") };
}) };
} catch (ka) {}
};
var B = [].filter.call(n.children, function (ia) { return ia !== x && ia.classList && ia.classList.contains("rv-painel") && !ia.hasAttribute("data-rv-sai-sel") && !ia.hasAttribute("data-rv-fixo"); });
var C = 0, D = B.length;
if (!this._ajusteLento && D > 1) {
var E = this._zoomDe(n), F = n.scrollWidth, G = B.map(function (ia) { return ia.getBoundingClientRect().right; }), H = -1;
for (var I = D - 1; I >= 1 && F > s + 1; I--) { if (F - (G[D - 1] - G[I - 1]) / E <= s + 1) { H = I; break; } }
if (H > 0) {
for (var J = H; J < D; J++) z.appendChild(B[J]);
C = D - H;
if (n.scrollWidth <= s + 1) {
while (C > 1) {
var K = B[D - C];
this._voltaFaixa(n, K, x);
if (n.scrollWidth > s + 1) { z.insertBefore(K, z.firstChild); break; }
C--;
}
}
}
}
for (var L = D - 1 - C; L >= 0 && n.scrollWidth > s + 1; L--) {
if (L === 0 && C === 0) break;
z.insertBefore(B[L], z.firstChild); C++;
}
var M = this, N = function (ia) {
var ja = ia.offsetWidth;
if (!M._encolherPainel(ia, true)) return false;
if (ia.offsetWidth < ja) return true;
M._encolherPainel(ia, false); return false;
};
var O = h() ? h().abaAtiva() : "", P = function (ia) {
var ja = [].filter.call(n.children, function (ka) { return ka !== x && ka !== ia && ka.classList && ka.classList.contains("rv-painel") && !ka.hasAttribute("data-rv-sai-sel"); });
return ja.map(function (ka, la) {
var ma = ka.querySelector(":scope > .rv-painel-nome"), na = ma ? ma.textContent : "", oa = 0;
try { oa = a.BimFita && a.BimFita.recolhe ? a.BimFita.recolhe(O, na) : 0; } catch (pa) { oa = 0; }
return { p: ka, w: oa, i: la, t: na };
}).filter(function (ka) { return ka.t !== "Selecionar"; }).sort(function (ka, la) { return la.w - ka.w || la.i - ka.i; }).map(function (ka) { return ka.p; });
};
while (C > 0) {
var Q = z.firstChild;
if (!Q) break;
var R = C === 1, S = [];
if (R) x.style.display = "none";
this._voltaFaixa(n, Q, x);
if (n.scrollWidth > s + 1 && N(Q)) S.push(Q);
if (n.scrollWidth > s + 1) {
var T = P(Q);
for (var U = 0; U < T.length && n.scrollWidth > s + 1; U++) if (N(T[U])) S.push(T[U]);
}
if (n.scrollWidth <= s + 1) { C--; continue; }
for (var V = 0; V < S.length; V++) this._encolherPainel(S[V], false);
z.insertBefore(Q, z.firstChild);
if (R) x.style.display = "";
break;
}
if (C && !r && m.getAttribute("data-fx-ctx") === "1" && a.BimRibbon && a.BimRibbon.abaAtiva && a.BimRibbon.abaAtiva() === "modificar") {
var W = null;
[].forEach.call(n.querySelectorAll(".rv-painel"), function (ia) { var ja = ia.querySelector(":scope > .rv-painel-nome"); if (!W && ja && ja.textContent === "Área de transferência") W = ia; });
if (W) {
if (W.parentNode !== n) n.insertBefore(W, x);
W.setAttribute("data-rv-sai-sel", "1"); W.style.display = "none";
this._saiAreaTransf = true;
this._ajustarFita();
A();
return;
}
}
var X = function (ia) {
if (ia.hasAttribute("data-rv-icones")) return null;
var ja = ia.offsetWidth, ka = !ia.__rvEncolhido && M._encolherPainel(ia, true);
ia.setAttribute("data-rv-icones", "1");
if (ia.offsetWidth < ja) return { p: ia, enc: ka };
ia.removeAttribute("data-rv-icones"); if (ka) M._encolherPainel(ia, false);
return null;
};
var Y = function (ia) { for (var ja = ia.length - 1; ja >= 0; ja--) { ia[ja].p.removeAttribute("data-rv-icones"); if (ia[ja].enc) M._encolherPainel(ia[ja].p, false); } };
var Z = false;
try { Z = !!(a.localStorage && a.localStorage.getItem("orcapro:bim:fita-icones") === "0"); } catch (ia) { Z = false; }
while (C > 0 && !Z) {
var _ = z.firstChild;
if (!_) break;
var $ = C === 1, aa = [], ba;
if ($) x.style.display = "none";
this._voltaFaixa(n, _, x);
if (n.scrollWidth > s + 1 && (ba = X(_))) aa.push(ba);
if (n.scrollWidth > s + 1) {
var ca = P(_);
for (var da = 0; da < ca.length && n.scrollWidth > s + 1; da++) if ((ba = X(ca[da]))) aa.push(ba);
}
if (n.scrollWidth <= s + 1) { C--; continue; }
Y(aa);
z.insertBefore(_, z.firstChild);
if ($) x.style.display = "";
break;
}
var ea = function () { return n.scrollWidth <= s + 1; }, fa = n.querySelector(":scope > .rv-painel[data-rv-fixo]"), ga = null;
[].forEach.call(n.children, function (ia) {
var ja = ia !== x && ia !== fa && ia.classList && ia.classList.contains("rv-painel") && !ia.hasAttribute("data-rv-sai-sel") ? ia.querySelector(":scope > .rv-painel-nome") : null;
if (!ga && ja && ja.textContent !== "Selecionar") ga = ia;
});
var ha = function (ia, ja, ka) { if (ka && !ia.__rvEncolhido) M._encolherPainel(ia, true); if (ja) ia.setAttribute("data-rv-icones", "1"); };
if (ga && !Z && (ga.__rvEncolhido || ga.hasAttribute("data-rv-icones"))) {
[true, false].some(function (ia) {
var ja = ga.hasAttribute("data-rv-icones"), ka = !!ga.__rvEncolhido, la = [], ma = false, na;
if (!ia && !ja) return true;
ga.removeAttribute("data-rv-icones"); if (ia) M._encolherPainel(ga, false);
P(ga).forEach(function (oa) { if (oa !== fa && !ea() && (na = X(oa))) la.push(na); });
if (fa && !ea()) ma = N(fa);
if (ea()) return true;
if (ma) M._encolherPainel(fa, false);
Y(la); ha(ga, ja, ka);
return false;
});
}
P(null).reverse().forEach(function (ia) {
if (ia.hasAttribute("data-rv-icones")) { ia.removeAttribute("data-rv-icones"); if (!ea()) ia.setAttribute("data-rv-icones", "1"); }
if (ia.__rvEncolhido && !ia.hasAttribute("data-rv-icones")) { M._encolherPainel(ia, false); if (!ea()) M._encolherPainel(ia, true); }
});
if (!C) { n.removeChild(x); A(); return; }
this._fecharMais(m, x, y, z, C, o);
A();
},
_voltaFaixa: function (l, m, n) {
var o = +m.getAttribute("data-ord"), p = null;
[].forEach.call(l.children, function (q) { if (!p && q !== n && q.getAttribute("data-ord") != null && +q.getAttribute("data-ord") > o) p = q; });
l.insertBefore(m, p || n);
},
_largOpcoes: function (l) { var m = l.querySelector(":scope > .bbo"); return m ? m.offsetWidth : 0; },
_novoMais: function () {
var l = this, m = b("div", "rv-painel rv-fita-mais"), n = b("button", "rv-painel-rec"), o = b("div", "rv-fita-mais-corpo");
n.type = "button"; n.setAttribute("data-rv-rec", "mais"); n.setAttribute("aria-haspopup", "true"); n.setAttribute("aria-expanded", "false");
n.innerHTML = d("camadas", 32) + '<span class="rv-painel-rec-nome">Mais painéis<span class="rv-painel-rec-seta" aria-hidden="true">▾</span></span>';
n.onclick = function (p) { if (p) p.stopPropagation(); l._abrirPainelFita(m, m.getAttribute("data-aberto") !== "1"); };
m.appendChild(n); m.appendChild(o);
return { mais: m, rec: n, corpo: o };
},
_fecharMais: function (l, m, n, o, p, q) {
var r = this;
l.setAttribute("data-rv-recolhe", "1");
n.setAttribute("data-rv-n", String(p));
n.title = "Mais painéis (" + p + "): abrir os comandos que não couberam na faixa";
if (o.querySelector('.rv-cmd[aria-pressed="true"]')) n.setAttribute("data-rv-ligado", "1");
[].forEach.call(o.querySelectorAll(".rv-cmd"), function (s) { s.scrollIntoView = function () { r._abrirPainelFita(m, true); }; });
if (q) r._abrirPainelFita(m, true);
},
_reporFita: function (l, m, n, o, p) {
var q = this, r = {};
[].forEach.call(l.querySelectorAll(".rv-painel[data-ord]"), function (u) { r[u.getAttribute("data-ord")] = u; });
if (Object.keys(r).length !== n.ps.length || n.ps.some(function (u) { return !r[u.o]; })) return false;
var s = null, t = 0;
n.ps.forEach(function (u) {
var v = r[u.o];
if (u.s) { v.setAttribute("data-rv-sai-sel", "1"); v.style.display = "none"; q._saiAreaTransf = false; }
if (u.e) q._encolherPainel(v, true);
if (u.i) v.setAttribute("data-rv-icones", "1");
if (u.m) { if (!s) { s = q._novoMais(); l.appendChild(s.mais); } s.corpo.appendChild(v); t++; }
});
if ((l.scrollWidth <= o + 1) !== n.cabe) return false;
if (s) this._fecharMais(m, s.mais, s.rec, s.corpo, t, p);
return true;
},
_encolherPainel: function (l, m) {
var n = l && l.querySelector(".rv-painel-corpo"), o = this;
if (!n) return false;
if (!m) {
var p = l.__rvEncolhido; if (!p) return false;
while (n.firstChild) n.removeChild(n.firstChild);
p.layout.forEach(function (v) { if (v.filhos) v.filhos.forEach(function (w) { v.el.appendChild(w); }); n.appendChild(v.el); });
p.grandes.forEach(function (v) {
v.b.classList.remove("rv-cmd-sm");
var w = v.b.querySelector(".rv-cmd-rot"); if (w) w.innerHTML = v.rot;
if (v.mi && v.mi.parentNode) v.mi.parentNode.replaceChild(v.svg, v.mi);
else if (v.svg) { v.svg.setAttribute("width", v.w); v.svg.setAttribute("height", v.h); }
});
l.__rvEncolhido = null; l.removeAttribute("data-rv-encolhido");
return true;
}
if (l.__rvEncolhido || l.hasAttribute("data-rv-grade")) return false;
var q = [].filter.call(n.children, function (v) { return v.classList && v.classList.contains("rv-cmd") && !v.classList.contains("rv-cmd-sm"); });
if (!q.length) return false;
var r = [].map.call(n.children, function (v) { return { el: v, filhos: v.classList && v.classList.contains("rv-col") ? [].slice.call(v.children) : null }; });
var s = q.map(function (v) {
var w = v.querySelector(".rv-cmd-rot"), x = v.querySelector(".rv-cmd-ico > svg, .rv-cmd-ico > img");
return { b: v, rot: w ? w.innerHTML : "", svg: x, w: x ? x.getAttribute("width") : null, h: x ? x.getAttribute("height") : null };
});
var t = [];
r.forEach(function (v) { if (v.filhos) t = t.concat(v.filhos); else t.push(v.el); });
s.forEach(function (v) {
v.b.classList.add("rv-cmd-sm");
var w = v.svg && v.svg.classList.contains("ix27") ? b("span") : null;
if (w) { w.innerHTML = d(v.svg.getAttribute("data-ic"), 16, v.b.getAttribute("data-rv-cmd")); v.mi = w.firstElementChild; v.svg.parentNode.replaceChild(v.mi, v.svg); }
else if (v.svg) { v.svg.setAttribute("width", "16"); v.svg.setAttribute("height", "16"); }
var x = v.b.querySelector(".rv-cmd-rot");
if (x) {
var y = !!x.querySelector(".rv-cmd-seta"), z = b("span", null, o._linhasRotulo(v.b.getAttribute("aria-label") || x.textContent, false)[0]);
if (y) z.appendChild(b("span", "rv-cmd-seta", "▾"));
x.innerHTML = ""; x.appendChild(z);
}
});
while (n.firstChild) n.removeChild(n.firstChild);
var u = null;
t.forEach(function (v) { if (!u || u.childNodes.length >= 3) { u = b("div", "rv-col"); n.appendChild(u); } u.appendChild(v); });
l.__rvEncolhido = { layout: r, grandes: s };
l.setAttribute("data-rv-encolhido", "1");
return true;
},
_vigiarFita: function (l) {
var m = this;
if (!a.ResizeObserver || this._roFitaEl === l) return;
try {
if (this._roFita) this._roFita.disconnect();
this._roFita = new a.ResizeObserver(function () {
var n = m._roFitaEl; if (!n) return;
var o = n.clientWidth;
if (m._roAg || o === m._fitaLarg) return;
m._fitaLarg = o;
m._roAg = true;
(a.requestAnimationFrame || setTimeout)(function () { m._roAg = false; if (m._raiz) m._ajustarFita(); });
});
this._roFita.observe(l); this._roFitaEl = l;
} catch (n) { this._roFita = null; this._roFitaEl = null; }
},
_zoomDe: function (l) {
try { var m = l.offsetWidth, n = l.getBoundingClientRect().width; return m > 0 && n > 0 ? n / m : 1; } catch (o) { return 1; }
},
_posicionarMais: function (l) {
var m = this._raiz, n = m && m.querySelector(".rv-fita"), o = l && l.querySelector(".rv-fita-mais-corpo");
if (!n || !o) return;
var p = this._zoomDe(n), q = n.getBoundingClientRect(), r = a.innerWidth || document.documentElement.clientWidth, s = a.innerHeight || document.documentElement.clientHeight;
var t = Math.round(q.bottom + 2);
o.style.position = "fixed";
o.style.top = (t / p) + "px";
o.style.right = (Math.max(8, Math.round(r - q.right + 4)) / p) + "px";
o.style.left = "auto";
o.style.maxWidth = (Math.max(240, r - 16) / p) + "px";
o.style.maxHeight = (Math.max(140, s - t - 34) / p) + "px";
},
_abrirPainelFita: function (l, m) {
var n = this, o = this._raiz; if (!o) return;
[].forEach.call(o.querySelectorAll(".rv-fita-mais[data-aberto]"), function (q) {
if (q === l && m) return;
q.removeAttribute("data-aberto");
var r = q.querySelector(".rv-painel-rec"); if (r) r.setAttribute("aria-expanded", "false");
});
if (this._fecharFita) { document.removeEventListener("pointerdown", this._fecharFita, true); document.removeEventListener("keydown", this._fecharFita, true); document.removeEventListener("click", this._fecharFita, true); this._fecharFita = null; }
if (this._reposMais) { a.removeEventListener("resize", this._reposMais); this._reposMais = null; }
this._painelAberto = null;
if (!l || !m) return;
l.setAttribute("data-aberto", "1");
this._painelAberto = "mais";
var p = l.querySelector(".rv-painel-rec"); if (p) p.setAttribute("aria-expanded", "true");
this._posicionarMais(l);
this._reposMais = function () { n._posicionarMais(l); };
a.addEventListener("resize", this._reposMais);
this._fecharFita = function (q) {
if (q.type === "keydown") { if (q.key === "Escape") { n._abrirPainelFita(null, false); try { if (p) p.focus(); } catch (t) {} } return; }
var r = q.target;
if (q.type === "click") {
var s = l.contains(r) && r.closest ? r.closest(".rv-cmd") : null;
if (s && !s.querySelector(".rv-cmd-seta")) setTimeout(function () { n._abrirPainelFita(null, false); }, 0);
return;
}
if (l.contains(r)) return;
n._abrirPainelFita(null, false);
};
document.addEventListener("pointerdown", this._fecharFita, true);
document.addEventListener("keydown", this._fecharFita, true);
document.addEventListener("click", this._fecharFita, true);
},
executar: function (l) {
if (l === "desfazer" || l === "refazer") {
var m = a.BimDelimitaUI; if (m && m.ativa && m.ativa()) { m[l](); return { ok: true, id: l, delim: true }; }
var n = a.BimFolhaUI;
if (n && n.abaAtiva && n.abaAtiva()) { var o = !!n[l](); if (!o) this.status(l === "desfazer" ? "Nada para desfazer na folha." : "Nada para refazer na folha."); return { ok: o, id: l, folha: true }; }
var p = a.BIM, q = !!(p && p[l] && p[l]());
this.status(q ? (l === "desfazer" ? "Desfeito (Ctrl+Y refaz)." : "Refeito.") : (l === "desfazer" ? "Nada para desfazer na modelagem." : "Nada para refazer."));
return { ok: q, id: l };
}
var r = j();
if (!r) return;
var s = r.executar(l);
this.pintarFita();
try {
var t = h() && h().comando ? h().comando(l) : null;
if (this._doca && this._doca.fitaSobre() && !(t && t.tipo === "menu")) { this._doca.fitaAbrirSobre(false); }
} catch (u) {}
if (!s.ok && s.motivo) {
try { if (a.UI && UI.toast) UI.toast(s.motivo, s.bloqueado || s.semAcao ? "erro" : "erro"); } catch (u) {}
}
if (typeof this._opts.onComando === "function") this._opts.onComando(l, s);
return s;
},
_lateral: function () {
var l = b("div", "rv-doca rv-props");
var m = b("div", "rv-doca-cab");
m.appendChild(b("span", null, "Propriedades"));
var n = b("button", "rv-x rv-recolher", "◀");
n.type = "button"; n.title = "Recolher Propriedades e Navegador (fica a aba com a seta para trazer de volta)";
n.onclick = (function (z) { return function () { z.alternarLateralFixa(true); }; })(this);
m.appendChild(n);
l.appendChild(m);
l.appendChild(b("div", "rv-doca-corpo"));
var o = b("div", "rv-props-pe");
var p = b("button", "rv-btn-tipo rv-aplicar", "Aplicar");
p.type = "button";
p.onclick = (function (z) { return function () { z._aplicarProps(); }; })(this);
[["grupo", "lista", "Propriedades por grupo"], ["az", "az", "Propriedades em ordem alfabética"], ["grupos", "recolher", "Abrir ou recolher todos os grupos"]].forEach(function (z) {
var A = b("button", "rv-props-ord"); A.type = "button"; A.setAttribute("data-rv-ord", z[0]); A.title = z[2]; A.setAttribute("aria-label", z[2]);
A.innerHTML = k._ICO_ORD[z[0]];
A.onclick = function () { k.ordemProps(z[0]); };
o.appendChild(A);
});
o.appendChild(p);
l.appendChild(o);
var q = b("div", "rv-doca rv-nav");
var r = b("div", "rv-doca-cab");
r.appendChild(b("span", null, "Navegador de projeto"));
q.appendChild(r);
var s = b("div", "rv-busca");
s.innerHTML = d("buscar", 13);
var t = b("input");
t.type = "search"; t.placeholder = "Pesquisar"; t.setAttribute("aria-label", "Pesquisar no Navegador de projeto");
t.oninput = (function (z) { return function () { z._filtrarArvore(this.value); }; })(this);
s.appendChild(t);
var u = a.BimNavegadorUI;
if (u) u.ferramentas(s);
q.appendChild(s);
var v = a.BimNavegador;
if (v && v.FILTROS && v.filtrar) {
var w = b("div", "rv-nav-filtro"); w.setAttribute("role", "group"); w.setAttribute("aria-label", "Mostrar no Navegador");
Object.keys(v.FILTROS).forEach(function (z) {
var A = b("button", "rv-nav-filtro-b"); A.type = "button"; A.title = v.FILTROS[z]; A.setAttribute("aria-label", "Mostrar: " + v.FILTROS[z]);
A.innerHTML = d((v.ICONES_FILTRO || {})[z] || "lista", 16); A.appendChild(b("span", "rv-nav-filtro-tx", v.FILTROS[z])); A.setAttribute("data-rv-nav-filtro", z);
w.appendChild(A);
});
w.onclick = (function (z) { return function (A) {
var B = A.target && A.target.closest ? A.target.closest("[data-rv-nav-filtro]") : null; if (!B) return;
v.definirFiltro(B.getAttribute("data-rv-nav-filtro"));
z.pintarArvore(z._estado.arvore);
}; })(this);
q.appendChild(w);
}
if (v && v.ETAPAS && v.definirEtapa) {
var x = b("label", "rv-nav-etapa"), y = b("select");
x.appendChild(b("span", null, "Etapa"));
y.setAttribute("data-rv-nav-etapa", "1"); y.setAttribute("aria-label", "Etapa do projeto: mostrar no Navegador só as vistas desta etapa");
y.title = "Mostrar no Navegador só as vistas da etapa do projeto. A etapa de cada vista é automática pelo tipo; Propriedades da vista › Etapa do projeto muda a dela.";
Object.keys(v.ETAPAS).forEach(function (z) { var A = b("option", null, v.ETAPAS[z]); A.value = z; y.appendChild(A); });
y.value = v.etapa();
y.onchange = (function (z) { return function () { v.definirEtapa(this.value); var A = a.Gestao; try { if (A && A._nivArvore) { A._nivArvore(); return; } } catch (B) {} z.pintarArvore(z._estado.arvore); } ; })(this);
x.appendChild(y);
q.appendChild(x);
}
q.appendChild(b("div", "rv-doca-corpo"));
if (u) { q.appendChild(u.legenda()); u.medir(q); }
return { props: l, nav: q };
},
_ICO_ORD: {
grupo: '<svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M1 2h6v3H1zM3 7h11v1H3zM3 10h11v1H3zM3 13h11v1H3z"/></svg>',
az: '<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" aria-hidden="true"><path d="M1.5 7.5 L4 1.5 L6.5 7.5 M2.4 5.5 H5.6 M1.5 9.5 H6.5 L1.5 14.5 H6.5 M11.5 2 V13.5 M9 11 L11.5 13.5 L14 11"/></svg>',
grupos: '<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" aria-hidden="true"><path d="M3.5 7 L8 2.5 L12.5 7 M3.5 13 L8 8.5 L12.5 13"/></svg>'
},
ordemProps: function (l) {
if (l === "grupos") {
var m = function () { return [].slice.call(this._raiz ? this._raiz.querySelectorAll(".rv-props .rv-params th") : []); }.bind(this);
var n = function (s) { var t = s.querySelector(".rv-seta"), u = s.closest("tbody"), v = s.querySelector("button[aria-expanded]"); return v ? v.getAttribute("aria-expanded") === "true" : t && t.textContent ? t.textContent !== "►" : !(u && /fechado/.test(u.className)); };
var o = m().length, p = m().some(n);
for (var q = 0; q < o; q++) { var r = m()[q]; if (r && n(r) === p) (r.querySelector("button") || r).click(); }
return;
}
try { localStorage.setItem("orcapro:bim:props-ordem", l === "az" ? "az" : "grupo"); } catch (s) {}
if (a.BimPropsUI && a.BimPropsUI.repintar && this._raiz && this._raiz.querySelector(".rv-props .bp1-paleta")) { try { a.BimPropsUI.repintar(); return; } catch (s) {} }
this.pintarProps(this._estado.props);
},
ordenarProps: function (l) {
l = l || (this._raiz && this._raiz.querySelector(".rv-props .rv-doca-corpo")); if (!l) return;
var m = false; try { m = localStorage.getItem("orcapro:bim:props-ordem") === "az"; } catch (n) {}
if (this._raiz) [].forEach.call(this._raiz.querySelectorAll(".rv-props-ord"), function (n) { var o = n.getAttribute("data-rv-ord"); if (o !== "grupos") n.setAttribute("aria-pressed", (o === "az") === m ? "true" : "false"); });
if (!m) return;
[].forEach.call(l.querySelectorAll("table.rv-params"), function (n) {
var o = [], p = [].filter.call(n.querySelectorAll("tr"), function (r) { return r.querySelector(".rv-p-nome"); });
if (!p.length) return;
p.forEach(function (r) { o.push({ r: r, n: r.querySelector(".rv-p-nome").textContent }); });
o.sort(function (r, s) { return r.n.localeCompare(s.n, "pt-BR"); });
var q = b("tbody"); q.setAttribute("data-rv-az", "1"); o.forEach(function (r) { r.r.style.display = ""; q.appendChild(r.r); });
[].forEach.call(n.querySelectorAll("tbody:not([data-rv-az])"), function (r) { [].forEach.call(r.querySelectorAll("tr"), function (s) { if (s.querySelector("th")) s.style.display = "none"; }); });
n.insertBefore(q, n.firstChild);
});
},
pintarProps: function (l) {
if (!this._raiz) return;
var m = this._raiz.querySelector(".rv-props .rv-doca-corpo");
if (!m) return;
if (!l && typeof this._opts.propsVista === "function") { try { l = this._opts.propsVista() || null; } catch (y) { l = null; } }
this._estado.props = l;
m.innerHTML = "";
if (!l) {
var n = b("div", null, "Nada selecionado. Dê dois cliques num elemento do modelo.");
n.style.cssText = "padding:14px 10px;color:var(--rv-tx-fraco);font-size:11.5px;line-height:1.5";
m.appendChild(n);
return;
}
if (typeof l.render === "function") {
try { l.render(m); return; } catch (y) { m.innerHTML = ""; }
}
var o = b("div", "rv-tipo");
var p = b("div", "rv-tipo-mini");
p.innerHTML = d(l.icone || "quadrado", 32);
o.appendChild(p);
var q = b("div", "rv-tipo-sel");
if (l.tipos && l.tipos.length) {
var r = b("select");
l.tipos.forEach(function (y) {
var z = b("option", null, y.rotulo);
z.value = y.id;
if (y.id === l.tipo) z.selected = true;
r.appendChild(z);
});
r.onchange = (function (y) { return function () { y._trocarTipo(this.value); }; })(this);
q.appendChild(r);
} else {
q.appendChild(b("div", null, l.titulo || ""));
}
try { q.title = l.titulo || ""; } catch (y) {}
o.appendChild(q);
m.appendChild(o);
var s = b("div", "rv-tipo-linha");
var t = b("b", null, l.titulo || ""); t.title = l.titulo || ""; s.appendChild(t);
if (!l.semEditarTipo) {
var u = b("button", "rv-btn-tipo", "Editar tipo");
u.type = "button";
u.onclick = (function (y) { return function () { y.executar("editar-tipo"); }; })(this);
s.appendChild(u);
} else if (!(l.tipos && l.tipos.length)) s.className += " rv-tipo-linha-rep";
m.appendChild(s);
var v = b("table", "rv-params");
var w = b("tbody");
var x = this;
(l.secoes || []).forEach(function (y) {
var z = b("tr");
var A = b("th");
A.colSpan = 2;
A.innerHTML = '<span class="rv-seta">▼</span>' + c(y.nome);
A.onclick = function () { x._colapsar(A); };
z.appendChild(A);
w.appendChild(z);
(y.params || []).forEach(function (B) {
if (B.tipo === "desenho") {
if (!B.html) return;
var C = b("tr"), D = b("td", "rv-p-desenho");
D.colSpan = 2; D.innerHTML = B.html; C.appendChild(D); w.appendChild(C);
return;
}
var E = b("tr");
if (B.leitura) E.className = "rv-p-off";
var F = b("td", "rv-p-nome", B.rotulo + (B.unidade ? " (" + B.unidade + ")" : "")); F.title = F.textContent;
E.appendChild(F);
var G = b("td", "rv-p-val");
G.appendChild(x._campo(B));
E.appendChild(G);
w.appendChild(E);
});
});
v.appendChild(w);
m.appendChild(v);
if (l.motivoLeitura) m.appendChild(b("div", "rv-p-aviso", l.motivoLeitura));
if (l.pendencia) m.appendChild(b("div", "rv-p-pend", l.pendencia));
this.ordenarProps(m);
},
_campo: function (l) {
var m = this;
if (l.leitura) {
var n = l.valor == null || l.valor === "" ? "—" : (typeof l.valor === "boolean" ? (l.valor ? "Sim" : "Não") : String(l.valor));
var o = b("span", "rv-p-ro", n);
if (l.motivo) o.title = l.motivo;
return o;
}
if (l.tipo === "botao") {
var p = b("button", "rv-btn-tipo", l.rotuloBotao || "Editar…");
p.type = "button";
p.onclick = function () { if (typeof l.fn === "function") l.fn(); else if (l.acao) m.executar(l.acao); };
return p;
}
if (l.tipo === "sim-nao") {
var q = b("input"); q.type = "checkbox"; q.checked = !!l.valor;
q.setAttribute("data-rv-p", l.id);
q.onchange = function () { m._mudouProp(l, this.checked); };
return q;
}
if (l.tipo === "cor") {
var r = b("input"); r.type = "color"; r.value = /^#[0-9a-fA-F]{6}$/.test(String(l.valor || "")) ? String(l.valor) : "#ffffff";
r.setAttribute("data-rv-p", l.id); r.style.cssText = "width:44px;height:24px;padding:0;border:1px solid var(--rv-borda,#999);background:none;cursor:pointer";
r.onchange = function () { m._mudouProp(l, this.value); };
return r;
}
if (l.tipo === "lista") {
var s = b("select");
s.setAttribute("data-rv-p", l.id);
var t = {};
(l.opcoes || []).forEach(function (v) {
var w = b("option", null, v.rotulo != null ? v.rotulo : v);
w.value = v.id != null ? v.id : v;
if (w.value === String(l.valor)) w.selected = true;
if (v && v.grupo) {
if (!t[v.grupo]) { t[v.grupo] = b("optgroup"); t[v.grupo].label = v.grupo; s.appendChild(t[v.grupo]); }
t[v.grupo].appendChild(w);
} else s.appendChild(w);
});
s.onchange = function () { m._mudouProp(l, this.value); };
return s;
}
var u = b("input");
u.type = l.tipo === "numero" ? "number" : "text";
if (l.tipo === "numero" && l.passo) u.step = l.passo;
u.value = l.valor == null ? "" : l.valor;
u.setAttribute("data-rv-p", l.id);
if (l.placeholder) u.placeholder = l.placeholder;
if (l.title) u.title = l.title;
if (l.tipo !== "numero" && l.unidade === "m") u.setAttribute("inputmode", "decimal");
u.onchange = function () {
m._mudouProp(l, l.tipo === "numero" ? parseFloat(String(this.value).replace(",", ".")) : this.value);
};
u.onkeydown = function (v) { if (v.key === "Enter") { v.preventDefault(); this.blur(); } };
return u;
},
_mudouProp: function (l, m) {
var n = this._estado.props;
if (!n) return;
if (typeof l.aoMudar === "function") { try { l.aoMudar(m); } catch (q) {} }
var o = n.onMudar || this._opts.onMudarProp;
if (typeof o !== "function") return;
var p = o(l.id, m, n, l);
if (p && p !== n) this.pintarProps(p);
else if (p === true) this.pintarProps(n);
},
_colapsar: function (l) {
var m = l.parentNode, n = l.querySelector(".rv-seta");
var o = n.textContent === "▼";
n.textContent = o ? "►" : "▼"; l.setAttribute("aria-expanded", o ? "false" : "true");
var p = m.nextSibling;
while (p && !(p.firstChild && p.firstChild.tagName === "TH")) {
p.style.display = o ? "none" : "";
p = p.nextSibling;
}
},
_aplicarProps: function () {
if (!this._raiz || !this._estado.props) return;
var l = {};
this._raiz.querySelectorAll("[data-rv-p]").forEach(function (n) {
var o = n.getAttribute("data-rv-p");
l[o] = n.type === "checkbox" ? n.checked : n.value;
});
var m = this._opts.onAplicarProps;
if (typeof m === "function") m(l, this._estado.props);
},
_trocarTipo: function (l) {
var m = this._opts.onTrocarTipo;
if (typeof m === "function") m(l, this._estado.props);
},
pintarArvore: function (l) {
if (!this._raiz) return;
var m = this._raiz.querySelector(".rv-nav .rv-doca-corpo"), n = a.BimNavegador, o = a.BimNavegadorUI;
if (!m || !n || !o) return;
this._estado.arvore = l;
var p = n.filtro();
this._raiz.querySelectorAll("[data-rv-nav-filtro]").forEach(function (q) { var r = q.getAttribute("data-rv-nav-filtro") === p ? "true" : "false"; if (q.getAttribute("aria-pressed") !== r) q.setAttribute("aria-pressed", r); });
o.pintar(m, l, this._navApi());
},
_navApi: function () {
var l = this;
return this._navApi0 || (this._navApi0 = {
ico: d,
obra: function () { var m = a.Gestao; return (m && m._bimSel) || "geral"; },
docs: function () { return l._estado.docs; },
status: function (m) { l.status(m); },
onNo: function (m) { if (l._opts && typeof l._opts.onNo === "function") l._opts.onNo(m); },
onDoc: function (m, n) { if (l._opts && typeof l._opts.onDocAcao === "function") l._opts.onDocAcao(m, n); },
menu: function (m, n, o) { l._menuNo(m, n, o); },
arrastar: function (m, n, o) { var p = a.BimFolhaUI; if (p && p.ativo()) p.arrastarInicio(m, n, o); else m.preventDefault(); }
});
},
_filtrarArvore: function (l) { if (this._raiz && a.BimNavegadorUI) a.BimNavegadorUI.pesquisar(l); },
_docs: function () {
var l = b("div", "rv-docs");
this._pintarDocs(l);
return l;
},
_icoDoc: function (l, m) {
l = String(l || "");
if (/^fl-/.test(l)) return "prancha";
if (m === "2d" || /^(pl|d2|planta)/.test(l)) return /corte|elev|^co[-:]|^el[-:]|^cx-|^sv/.test(l) ? "corte" : "planta";
return /tab|qto/.test(l) ? "tabela" : "cubo";
},
_pintarDocs: function (l) {
var m = this;
var n = l || (this._raiz && this._raiz.querySelector(".rv-docs"));
if (!n) return;
n.innerHTML = "";
var o = function (s, t) { if (typeof m._opts.onDocAcao === "function") m._opts.onDocAcao(s, t); };
this._estado.docs.forEach(function (s) {
var t = b("div", "rv-doc");
t.setAttribute("data-rv-doc", s.id);
var u = m._pontoDoc(s.id); if (u) t.setAttribute("data-nb-disc", u);
t.setAttribute("aria-selected", s.ativo ? "true" : "false");
if (s.fora) t.setAttribute("data-rv-fora", "1");
var v = b("span", "rv-doc-ico"); v.innerHTML = d(m._icoDoc(s.id, s.tipo), 16); v.setAttribute("aria-hidden", "true"); t.appendChild(v);
t.appendChild(b("span", "rv-doc-tx", s.nome + (s.fora ? " ↗" : "")));
t.title = s.nome + " — " + (s.fora ? "esta vista está em outra janela — clique para trazê-la para a frente" : "botão direito: outra janela, duplicar, fechar");
if (s.fechavel !== false && s.id !== "3d") {
var w = b("span", "rv-x", "✕");
w.title = "Fechar esta vista";
w.onclick = function (x) { x.stopPropagation(); o("fechar", s.id); };
t.appendChild(w);
}
t.onclick = function () { if (s.fora) o("focar", s.id); else m.abrirDoc(s.id); };
t.oncontextmenu = function (x) { x.preventDefault(); m._menuDoc(x.clientX, x.clientY, s, o); };
n.appendChild(t);
});
var p = b("div", "rv-docs-dir");
var q = b("button", "rv-docs-bt");
q.type = "button"; q.innerHTML = d("mais", 13) + "<span>Nova vista</span>"; q.title = "Duplicar a vista 3D ativa numa aba nova (câmera, caixa de corte e ViewCube próprios)";
q.onclick = function () { o("nova", null); };
var r = b("button", "rv-docs-bt");
r.type = "button"; r.setAttribute("data-rv-lado", "1");
r.setAttribute("aria-pressed", this._estado.lado ? "true" : "false");
r.innerHTML = d("grade", 13) + "<span>" + (this._estado.lado ? "Abas" : "Lado a lado") + "</span>";
r.title = this._estado.lado ? "Voltar a uma vista por vez (abas)" : "Mostrar as vistas abertas lado a lado";
r.onclick = function () { o("lado", null); };
p.appendChild(q); p.appendChild(r);
n.appendChild(p);
},
_menuDoc: function (l, m, n, o) {
var p = [["janela", n.fora ? "Trazer de volta para esta janela" : "Abrir em outra janela (outro monitor)"], ["duplicar", "Duplicar esta vista"], ["lado", this._estado.lado ? "Voltar para abas" : "Vistas lado a lado"]];
if (n.id !== "3d") p.push(["fechar", "Fechar"]);
this._menuNo(l, m, p.map(function (q) { return { id: q[0], rotulo: q[1], fn: function () { o(q[0], n.id); } }; }));
},
_menuNo: function (l, m, n) {
var o = document.querySelector(".rv-menu-doc"); if (o) o.parentNode.removeChild(o);
var p = b("div", "rv-menu-doc");
(n || []).forEach(function (r) {
var s = b("div", null, r.rotulo);
if (r.id) s.setAttribute("data-rv-menu-item", r.id);
if (r.filhos && r.filhos.length) {
var t = b("div"); t.style.cssText = "display:none;padding-left:12px";
r.filhos.forEach(function (u) {
var v = b("div", null, u.rotulo); if (u.id) v.setAttribute("data-rv-menu-item", u.id);
v.onclick = function (w) { w.stopPropagation(); if (p.parentNode) p.parentNode.removeChild(p); if (typeof u.fn === "function") u.fn(); };
t.appendChild(v);
});
s.onclick = function (u) { u.stopPropagation(); t.style.display = t.style.display === "none" ? "" : "none"; };
p.appendChild(s); p.appendChild(t); return;
}
s.onclick = function () { if (p.parentNode) p.parentNode.removeChild(p); if (typeof r.fn === "function") r.fn(); };
p.appendChild(s);
});
document.body.appendChild(p);
var q = p.getBoundingClientRect();
p.style.left = Math.max(4, Math.min(l, (window.innerWidth || 800) - q.width - 6)) + "px";
p.style.top = Math.max(4, Math.min(m, (window.innerHeight || 600) - q.height - 6)) + "px";
setTimeout(function () {
document.addEventListener("pointerdown", function r(s) { if (!p.contains(s.target)) { if (p.parentNode) p.parentNode.removeChild(p); document.removeEventListener("pointerdown", r, true); } }, true);
}, 0);
},
definirDocs: function (l, m) {
this._estado.docs = (l || []).map(function (n) { return { id: n.id, nome: n.nome, ativo: !!n.ativo, fechavel: n.fechavel, fora: !!n.fora, pvId: n.pvId }; });
this._estado.lado = !!m;
this._pintarDocs();
if (this._raiz && a.BimNavegadorUI) a.BimNavegadorUI.marcar();
},
abrirDoc: function (l) {
this._estado.docs.forEach(function (m) { m.ativo = m.id === l; });
this._pintarDocs();
if (typeof this._opts.onDoc === "function") this._opts.onDoc(l);
},
novoDoc: function (l, m) {
if (!this._estado.docs.some(function (n) { return n.id === l; })) {
this._estado.docs.push({ id: l, nome: m, ativo: false });
}
this.abrirDoc(l);
},
fecharDoc: function (l) {
this._estado.docs = this._estado.docs.filter(function (m) { return m.id !== l; });
if (this._estado.docs.length && !this._estado.docs.some(function (m) { return m.ativo; })) {
this._estado.docs[0].ativo = true;
}
this._pintarDocs();
},
_vistabar: function () {
var l = this;
var m = b("div", "rv-vistabar");
m.appendChild(b("span", "rv-vb-rot", "Vista 3D"));
[
{ id: "estilo", ico: "pincel", dica: "Estilo de exibição" },
{ id: "sombras", ico: "sol", dica: "Sombras", alterna: true },
{ id: "ceu", ico: "nuvem", dica: "Céu com nuvens atrás do modelo", alterna: true },
{ id: "planta", ico: "planta", dica: "Plano de corte da planta", alterna: true },
{ id: "corte", ico: "corte", dica: "Corte", alterna: true },
{ id: "visibilidade", ico: "olho", dica: "Visibilidade e raio-X" },
{ id: "snap", ico: "ima", dica: "Snap" },
{ id: "home", ico: "casa", dica: "Enquadrar tudo" },
{ id: "fx-recuperar-vista", ico: "ciclo", dica: "Recuperar vista 3D (RV): o modelo sumiu? Desliga corte, isolar e ocultar temporário, enquadra tudo e refaz o desenho" },
{ id: "foto", ico: "camera", dica: "Foto da vista" }
].forEach(function (z) {
var A = b("button", "rv-vb");
A.type = "button"; A.title = z.dica; A.setAttribute("aria-label", z.dica);
A.setAttribute("data-rv-vb", z.id);
A.innerHTML = d(z.ico, 14);
if (z.id === "estilo" && document.documentElement.getAttribute("data-visual") === "nova" && a.BimEstilo) {
A.className = "rv-vb rv-vb-estilo"; A.setAttribute("data-rv-estilo", "1");
A.title = "Estilo visual: linha oculta, sombreado, textura ou realista"; A.setAttribute("aria-label", A.title);
A.setAttribute("aria-haspopup", "menu");
A.innerHTML = d(z.ico, 14) + "<span>" + c(a.BimEstilo.rotulo()) + "</span>";
A.onclick = function () { a.BimEstilo.menu(A); };
m.appendChild(A);
return;
}
A.onclick = function () {
var B = l.executar(z.id);
if (z.alterna && B && B.ok) A.setAttribute("aria-pressed", B.ligado ? "true" : "false");
};
m.appendChild(A);
});
if (a.BimInstUI && a.BimInstUI.botaoNivel) { var n = a.BimInstUI.botaoNivel(b, d); if (n) { var o = m.querySelector('[data-rv-vb="estilo"]'); m.insertBefore(n, o ? o.nextSibling : null); } }
if (a.BimCoresCatUI && a.BimCoresCatUI.botaoBarra) { var p = a.BimCoresCatUI.botaoBarra(b, d); if (p) m.appendChild(p); }
if (a.WoodFrameUI && a.WoodFrameUI.botaoBarra) { var q = a.WoodFrameUI.botaoBarra(b, d); if (q) m.appendChild(q); }
var r = [];
if (a.BimApresentacaoUI && a.BimApresentacaoUI.botaoBarra) { var s = a.BimApresentacaoUI.botaoBarra(b, d); if (s) r.push(s); }
if (a.BimAbrirUI && a.BimAbrirUI.botaoBarra) { var t = a.BimAbrirUI.botaoBarra(b, d); if (t) r.push(t); }
if (a.BimTwinmotion && a.BimTwinmotion.botaoBarra) { var u = a.BimTwinmotion.botaoBarra(b, d); if (u) r.push(u); }
if (r.length) m.appendChild(this._menuMaisBarra(r, b));
if (a.InfTerrenoMouse && a.InfTerrenoMouse.botaoBarra) m.appendChild(a.InfTerrenoMouse.botaoBarra(b, d));
if (a.BimInstUI && a.BimInstUI.botaoBarra) { var v = a.BimInstUI.botaoBarra(b, d); if (v) m.appendChild(v); }
var w = b("button", "rv-vb");
w.type = "button";
w.title = "Mão: o botão esquerdo move a vista (desligada, o esquerdo seleciona; o botão do meio move sempre)";
w.setAttribute("aria-label", w.title);
w.setAttribute("data-rv-vb", "mao");
w.setAttribute("aria-pressed", a.BimSelecao && a.BimSelecao.mao() ? "true" : "false");
w.innerHTML = d("mao", 14);
w.onclick = function () {
var z = a.BimSelecao; if (!z) return;
w.setAttribute("aria-pressed", z.mao(!z.mao()) ? "true" : "false");
};
m.appendChild(w);
var x = b("button", "rv-vb");
x.type = "button";
x.title = "Esconder/mostrar Propriedades e Navegador de projeto";
x.setAttribute("aria-label", x.title);
x.setAttribute("data-rv-vb", "lateral-off");
x.innerHTML = d("prancha", 14);
x.onclick = function () {
var z = l.alternarLateralFixa();
x.setAttribute("aria-pressed", z ? "true" : "false");
};
m.appendChild(x);
var y = b("button", "rv-vb");
y.type = "button";
y.title = "Modo modelagem: só a vista e a ferramenta (F11; Esc sai)";
y.setAttribute("aria-label", y.title);
y.setAttribute("data-rv-vb", "foco");
y.innerHTML = d("expandir", 14);
y.onclick = function () {
var z = l.alternarFoco();
y.setAttribute("aria-pressed", z ? "true" : "false");
};
m.appendChild(y);
try { if (a.BimVistasUI && a.BimVistasUI.montarBarra) a.BimVistasUI.montarBarra(m, b, d); } catch (z) {}
this._compactarVb(m);
return m;
},
_compactarVb: function (l) {
if (!l || l.__rvCompacto) return;
l.__rvCompacto = true;
var m = false, n = null, o = 0, p = null, q = null, r = null, s = false;
var t = l.__rvVbN = { medir: 0, pula: 0 };
function u() {
var B = 0; l.setAttribute("data-rv-vb-compacto", "0");
while (B < 3 && l.scrollWidth > l.clientWidth + 1) { B++; l.setAttribute("data-rv-vb-compacto", String(B)); }
return B;
}
l.__rvVbMedirAntigo = function () { if (!l.isConnected || !l.clientWidth) return -1; return u(); };
function v() {
var B = [q, l.children.length, (l.textContent || "").length];
for (var C = 0; C < l.children.length; C++) { var D = l.children[C]; B.push((D.hidden ? 1 : 0) + ":" + (D.getAttribute("data-ctx") || "") + ":" + D.__rvW); }
return B.join("|");
}
function w() {
var B = [q, l.children.length];
for (var C = 0; C < l.children.length; C++) { var D = l.children[C]; B.push((D.hidden ? 1 : 0) + ":" + (D.getAttribute("data-ctx") || "")); }
return B.join("|");
}
function x() {
m = false; n = null; s = false; r = w();
if (a.__r11Mut === "barra") return;
if (!l.isConnected || !(q != null ? q : l.clientWidth)) return;
var B = v();
if (B === p) { t.pula++; return; }
p = B; t.medir++;
u();
}
var y = null;
function z() { if (!y) return; for (var B = 0; B < l.children.length; B++) { var C = l.children[B]; if (!C.__rvVbRo) { C.__rvVbRo = true; try { y.observe(C); } catch (D) {} } } }
function A() {
z();
if (w() !== r && a.__r11Mut !== "barra2") {
if (s) return;
s = true; m = true; o = Date.now();
if (n) clearTimeout(n);
n = setTimeout(x, 30); return;
}
if (s) return;
var B = Date.now();
if (!m) { m = true; o = B; }
else if (B - o >= 600) return;
if (n) clearTimeout(n);
n = setTimeout(x, 120);
}
try { if (a.ResizeObserver) { y = new a.ResizeObserver(function (B) {
for (var C = 0; C < B.length; C++) { var D = B[C].contentRect.width; if (B[C].target === l) q = D; else B[C].target.__rvW = D; }
A();
}); y.observe(l); } } catch (B) {}
try { if (a.MutationObserver) new a.MutationObserver(A).observe(l, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["hidden", "data-ctx"] }); } catch (B) {}
A();
},
_status: function () {
var l = b("div", "rv-status");
l.appendChild(b("div", "rv-status-sel", "Pronto"));
var m = b("div", "rv-status-dir");
m.innerHTML = '<span>Elementos: <b data-rv-st="n">0</b></span><span>Selecionado: <b data-rv-st="sel">—</b></span>';
try {
if (a.AutoUpdate && AutoUpdate.seloHtml) {
var n = a.document.createElement("span"); n.innerHTML = AutoUpdate.seloHtml("rv-selo");
var o = n.firstChild; o.onclick = function (C) { if (C && C.stopPropagation) C.stopPropagation(); AutoUpdate.clicarSelo(); };
m.appendChild(o);
}
} catch (C) {}
var p = b("span", "rv-status-icos"), q = this;
[["selecionar-id", "Selecionar pelo ID"], ["ctx-sel-cat", "Selecionar todos da mesma categoria"], ["fx-caixa-selecao", "Isolar a seleção numa caixa de corte (BX)"], ["fx-filtro-selecao", "Filtrar a seleção por categoria"]].forEach(function (C) {
var D = b("button", "rv-status-ico"), E = h() && h().comando ? h().comando(C[0]) : null; D.type = "button"; D.title = C[1]; D.setAttribute("aria-label", C[1]); D.setAttribute("data-rv-st-cmd", C[0]);
D.innerHTML = d((E && E.icone) || "filtro", 16, C[0]); D.onclick = function () { q.executar(C[0]); };
p.appendChild(D);
});
m.insertBefore(p, m.children[1]);
l.appendChild(m);
var r = b("div", "rv-status-aj"), s = this;
[["ctx-ajustar-caixa", "\u2193 Caixa no tubo", "Caixa + tubo selecionados (Ctrl+clique): a caixa desce pelo prolongador até a boca ficar na cota do tubo. Atalho AJ."],
["ctx-conectar-altura", "\u21b3 Ligar pela altura", "Tubo + tubo de destino (Ctrl+clique): liga na cota do destino, em L, sem diagonal."],
["ctx-ed-alinhar", "\u2550 Alinhar cota", "Tubos de água selecionados: vão para a cota do último selecionado. Atalho AT."],
["ctx-desconexoes", "\u26a0 Desconexões", "Mostra as pontas livres da rede."]].forEach(function (C) {
var D = b("button", "rv-status-ajb", C[1]); D.type = "button"; D.title = C[2]; D.setAttribute("data-rv-aj", C[0]);
D.onclick = function () { s.executar(C[0]); };
r.appendChild(D);
});
l.insertBefore(r, m);
var t = b("span", "rv-status-estilo"); t.hidden = true; t.setAttribute("data-rv-estilo-caixa", "1");
t.style.cssText = "display:inline-flex;align-items:center;gap:6px;flex:0 0 auto;margin:0 10px;align-self:center;height:20px;overflow:visible";
var u = b("span", "rv-status-estilo-rot", "Estilo da vista"); u.style.cssText = "font-size:11px;opacity:.8";
var v = b("select", "rv-status-estilo-sel"); v.setAttribute("data-rv-estilo", "1"); v.setAttribute("aria-label", "Estilo da vista"); v.title = "Estilo da vista: troca o modelo de vista, a disciplina, o V/G e o desenho desta vista na hora (Ctrl+Z desfaz)";
v.style.cssText = "height:18px;min-height:0;line-height:14px;padding:0 2px;margin:0;font-size:11px;min-width:165px;max-width:200px;box-sizing:border-box";
v.onchange = function () { try { if (a.BimVistasUI && a.BimVistasUI.mudarEstilo) a.BimVistasUI.mudarEstilo(v.value); } catch (C) {} };
t.appendChild(u); t.appendChild(v); l.insertBefore(t, m);
var w = b("span", "rv-status-estilo rv-status-destacar"); w.hidden = true; w.setAttribute("data-rv-destacar-caixa", "1");
w.style.cssText = "display:none;align-items:center;gap:6px;flex:0 0 auto;margin:0 10px 0 0;align-self:center;height:20px;overflow:visible";
var x = b("span", "rv-status-estilo-rot", "Destacar"); x.style.cssText = "font-size:11px;opacity:.8";
var y = b("select", "rv-status-estilo-sel"); y.setAttribute("data-rv-destacar", "1"); y.setAttribute("aria-label", "Disciplina em destaque");
y.title = "Coordenação: escolha a disciplina que fica em destaque; as outras ficam em tom claro e continuam liberadas para clicar e editar. Só na tela: a folha não muda.";
y.style.cssText = "height:18px;min-height:0;line-height:14px;padding:0 2px;margin:0;font-size:11px;min-width:120px;width:auto;max-width:215px;padding-right:22px;box-sizing:border-box";
y.onchange = function () { try { if (a.BimFocoUI) a.BimFocoUI.destacar(y.value); } catch (C) {} };
w.appendChild(x); w.appendChild(y); l.insertBefore(w, m);
var z = b("span", "rv-status-estilo rv-status-visual"); z.hidden = true; z.setAttribute("data-rv-visual-caixa", "1"); z.style.cssText = t.style.cssText;
var A = b("span", "rv-status-estilo-rot", "Modelo pronto"); A.style.cssText = u.style.cssText;
var B = b("select", "rv-status-estilo-sel"); B.setAttribute("aria-label", "Modelo de vista pronto"); B.title = "Modelo de vista pronto: linhas, cores, cotas e símbolos da planta, do corte, do 3D e da folha (Ctrl+Z desfaz)";
B.style.cssText = v.style.cssText.replace("165px", "120px");
B.onchange = function () { try { if (a.BimVisualUI) a.BimVisualUI.mudarBarra(B.value); } catch (C) {} };
z.appendChild(A); z.appendChild(B); l.insertBefore(z, m);
setTimeout(function () { try { if (a.BimFocoUI) a.BimFocoUI._pintarCaixa(); } catch (C) {} }, 0);
return l;
},
status: function (l, m) {
if (!this._raiz) return;
var n = this._raiz.querySelector(".rv-status-sel");
if (!n) return;
if (m !== "erro" && this._erroAte && Date.now() < this._erroAte) return;
if (m !== "erro") this._erroAte = 0;
n.textContent = l || "Pronto";
if (l && l.length > 60) n.setAttribute("title", l); else n.removeAttribute("title");
if (m === "erro" || m === "aviso") n.setAttribute("data-rv-tom", m); else n.removeAttribute("data-rv-tom");
},
aviso: function (l, m, n) {
if (!this._raiz || !l) return;
var o = /(^|\s)erro(\s|$)/.test(String(m || "")) ? "erro" : (/(^|\s)(aviso|warn)(\s|$)/.test(String(m || "")) ? "aviso" : "");
var p = String(l).replace(/\s+/g, " ").replace(/^\s+|\s+$/g, "");
var q = this, r = Math.max(typeof n === "number" && n > 0 ? n : 0, o === "erro" ? 9000 : 5000);
if (o !== "erro" && this._erroAte && Date.now() < this._erroAte) return;
if (this._avisoT) clearTimeout(this._avisoT);
if (o === "erro") this._erroAte = Date.now() + r;
this.status(p, o);
this._avisoT = setTimeout(function () {
var s = q._raiz && q._raiz.querySelector(".rv-status-sel");
q._erroAte = 0;
if (s && s.textContent === p) q.status("Pronto");
}, r);
},
contadores: function (l, m) {
if (!this._raiz) return;
var n = this._raiz.querySelector('[data-rv-st="n"]');
var o = this._raiz.querySelector('[data-rv-st="sel"]');
if (n) n.textContent = l == null ? "0" : String(l);
if (o) o.textContent = m == null ? "—" : String(m);
},
trocarTema: function (l) {
if (!this._raiz) return;
var m = this._raiz.getAttribute("data-rv-tema");
var n = l || (m === "escuro" ? "claro" : "escuro");
this._raiz.setAttribute("data-rv-tema", n);
this._aplicarDisc();
try { localStorage.setItem("orcapro:bim:tema-revit", n); } catch (o) {}
this._aplicarDesenho();
return n;
},
temaDesenho: function () {
var l = null; try { l = localStorage.getItem("orcapro:bim:tema-desenho"); } catch (m) { l = null; }
if (l === "claro" || l === "escuro") return l;
l = this._raiz ? this._raiz.getAttribute("data-rv-tema") : null;
return l === "claro" || l === "escuro" ? l : this.temaSalvo();
},
trocarTemaDesenho: function (l) {
var m = l === "claro" || l === "escuro" ? l : (this.temaDesenho() === "escuro" ? "claro" : "escuro");
try { if (this._raiz && m === this._raiz.getAttribute("data-rv-tema")) localStorage.removeItem("orcapro:bim:tema-desenho"); else localStorage.setItem("orcapro:bim:tema-desenho", m); } catch (n) {}
this._aplicarDesenho();
return m;
},
_aplicarDesenho: function () {
if (!this._raiz) return;
this._raiz.setAttribute("data-rv-desenho", this.temaDesenho());
if (this._opts && typeof this._opts.onTema === "function") this._opts.onTema(this.temaDesenho());
try { this.pintarFita(); } catch (l) {}
},
temaSalvo: function () {
try { return localStorage.getItem("orcapro:bim:tema-revit") || "claro"; } catch (l) { return "claro"; }
},
telaCheia: function (l) {
if (!this._raiz) return;
var m = this._raiz.getAttribute("data-rv-cheia") === "1";
var n = l == null ? !m : !!l;
this._raiz.setAttribute("data-rv-cheia", n ? "1" : "0");
if (typeof this._opts.onTelaCheia === "function") this._opts.onTelaCheia(n);
return n;
},
alternarFita: function () {
if (!this._raiz) return;
var l = this._raiz.getAttribute("data-rv-fita") === "1";
this._raiz.setAttribute("data-rv-fita", l ? "0" : "1");
return !l;
},
alternarLateral: function () {
if (!this._raiz) return;
var l = this._raiz.getAttribute("data-rv-lateral") === "1";
this._raiz.setAttribute("data-rv-lateral", l ? "0" : "1");
return !l;
},
menuPaineis: function (l) {
if (this._doca) return this._doca.menuGeral(l);
return null;
},
alternarLateralFixa: function (l) {
if (!this._raiz) return false;
if (this._doca) return this._doca.lateralFixa(l);
var m = this._raiz.getAttribute("data-rv-lateral-off") === "1";
var n = l == null ? !m : !!l;
this._raiz.setAttribute("data-rv-lateral-off", n ? "1" : "0");
try { localStorage.setItem("orcapro:bim:lateral-off", n ? "1" : "0"); } catch (o) {}
if (typeof this._opts.onLayout === "function") this._opts.onLayout();
return n;
},
docaDireita: function () { return this._direita || null; },
repintarVista: function () {
if (!this._raiz) return;
var l = this._estado.props;
if (!l || l.daVista) this.pintarProps(null);
},
direita: function (l, m, n) {
if (!this._raiz) return;
var o = this._raiz, p = !!l;
if (p) {
this._dirChave = m || this._dirChave || "";
var q = 0;
try { q = +localStorage.getItem("orcapro:bim:direita-w:" + this._dirChave) || 0; } catch (t) {}
var r = q || n || 440;
this._dirLarg = this._limitarDir(r);
o.style.setProperty("--rv-dir-w", this._dirLarg + "px");
}
var s = o.getAttribute("data-rv-direita") === "1";
o.setAttribute("data-rv-direita", p ? "1" : "0");
if (this._doca) {
if (s !== p) this._doca.sincronizar(p);
else if (p) this._doca.aplicarTamanhos();
}
if (s !== p && typeof this._opts.onLayout === "function") this._opts.onLayout();
},
revestAberto: function () { return !!(this._raiz && this._raiz.getAttribute("data-rv-revest") === "1"); },
painelRevest: function (l) {
var m = this._raiz, n = this._doca; if (!m || !this._revest || !a.BimRevestUI) return false;
var o = this.revestAberto(), p = o && this._revest.classList.contains("rv-pn-off"), q = l == null ? (!o || p) : !!l;
m.setAttribute("data-rv-revest", q ? "1" : "0");
if (q) a.BimRevestUI.montar(this._revest);
if (n) { if (q) n.mostrar("revest"); n.render(); n.aplicarTamanhos(); }
try { if (h()) h().setAtivo("revestimentos", q); this.pintarFita(); } catch (r) {}
if (o !== q && typeof this._opts.onLayout === "function") this._opts.onLayout();
return q;
},
custoAberto: function () { return !!(this._raiz && this._raiz.getAttribute("data-rv-custo") === "1"); },
painelCusto: function (l) {
var m = this._raiz, n = this._doca; if (!m || !this._custo || !a.OrcVivoUI) return false;
var o = this.custoAberto(), p = o && this._custo.classList.contains("rv-pn-off"), q = l == null ? (!o || p) : !!l;
m.setAttribute("data-rv-custo", q ? "1" : "0");
if (q) a.OrcVivoUI.montar(this._custo);
if (n) { if (q) n.mostrar("custo"); n.render(); n.aplicarTamanhos(); }
try { if (h()) h().setAtivo("orc-vivo", q); this.pintarFita(); } catch (r) {}
if (o !== q && typeof this._opts.onLayout === "function") this._opts.onLayout();
return q;
},
_limitarDir: function (l) {
var m = (this._raiz && this._raiz.clientWidth) || (window.innerWidth || 1400);
return Math.round(Math.max(280, Math.min(l, m * 0.75)));
},
escalaUi: function (l) {
if (!this._raiz) return 1;
if (l == null) { var m = parseFloat(this._raiz.style.getPropertyValue("--rv-ui")); return m > 0 ? m : 1; }
l = Math.max(0.7, Math.min(1.3, +l || 1));
this._raiz.style.setProperty("--rv-ui", String(l));
try { localStorage.setItem("orcapro:bim:escala-ui", String(l)); } catch (n) {}
if (typeof this._opts.onLayout === "function") this._opts.onLayout();
return l;
},
alternarFoco: function (l) {
if (!this._raiz) return false;
var m = this._raiz.getAttribute("data-rv-foco") === "1";
var n = l == null ? !m : !!l;
if (m && !n && this._focoTravado) {
if (typeof UI !== "undefined" && UI.toast) UI.toast(this._focoTravado, "aviso");
return true;
}
this._raiz.setAttribute("data-rv-foco", n ? "1" : "0");
try { if (a.AutoUpdate && AutoUpdate.garantirSeloFlutuante) AutoUpdate.garantirSeloFlutuante(); } catch (r) {}
if (n && !this._btnSairFoco) {
var o = this;
var p = b("button", "rv-foco-sair");
p.type = "button";
p.onclick = function () { o.alternarFoco(false); };
this._raiz.appendChild(p);
this._btnSairFoco = p;
this._pintarSairFoco();
var q = b("div", "rv-foco-mini");
q.setAttribute("role", "toolbar"); q.setAttribute("aria-label", "Acesso rápido do modo modelagem");
[{ ico: "voltar", dica: "Desfazer (Ctrl+Z)", fn: function () { o.executar("desfazer"); } },
{ ico: "avancar", dica: "Refazer (Ctrl+Y)", fn: function () { o.executar("refazer"); } },
{ ico: "camadas", dica: "Abrir Propriedades, Navegador ou a ferramenta por cima do 3D", menu: true }
].forEach(function (r) {
var s = b("button");
s.type = "button"; s.title = r.dica; s.setAttribute("aria-label", r.dica);
s.innerHTML = d(r.ico, 15);
s.onclick = function () { if (r.menu) { if (o._doca) o._doca.menuGeral(s, true); } else r.fn(); };
q.appendChild(s);
});
this._raiz.appendChild(q);
this._focoMini = q;
}
if (this._opts && typeof this._opts.onLayout === "function") this._opts.onLayout();
return n;
},
focoAtivo: function () { return !!(this._raiz && this._raiz.getAttribute("data-rv-foco") === "1"); },
travarFoco: function (l) {
this._focoTravado = l ? String(l) : "";
this._pintarSairFoco();
return !!this._focoTravado;
},
_pintarSairFoco: function () {
var l = this._btnSairFoco; if (!l) return;
if (this._focoTravado) { l.innerHTML = "<span>" + c(this._focoTravado) + "</span>"; l.title = this._focoTravado; }
else { l.innerHTML = d("fechar", 13) + "<span>Sair do foco (Esc)</span>"; l.title = ""; }
}
};
a.BimShell = k;
if (typeof module !== "undefined" && module.exports) module.exports = k;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
