/*RA:5b10feaa1b4f2189fee08aee193ecf13:2afab1bab5845abe5ad459077115ac06*/
(function (a) {
"use strict";
var b = 96 / 25.4;
function c(j) { return j && j.length ? j : []; }
function d(j) { return JSON.parse(JSON.stringify(j)); }
function e() { return a.FolhaEditar; }
function f(j) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(j); else if (a.UI && a.UI.status) a.UI.status(j); } catch (k) {} }
function g(j) { try { if (a.UI && a.UI.toast) a.UI.toast(j, "aviso"); } catch (k) {} f(j); }
var h = [
["girar-h", "Girar 90° horário", 1], ["girar-a", "Girar 90° anti-horário", 1], ["girar", "Girar por um ângulo…", 1],
["espelhar-h", "Espelhar (esquerda ↔ direita)", 1], ["espelhar-v", "Espelhar (cima ↔ baixo)", 1],
["repetir", "Repetir em linha ou grade…", 1], ["duplicar", "Duplicar (Ctrl+D)", 1],
["al-esquerda", "Alinhar à esquerda", 2], ["al-centro", "Alinhar ao centro (vertical)", 2], ["al-direita", "Alinhar à direita", 2],
["al-topo", "Alinhar pelo topo", 2], ["al-meio", "Alinhar ao meio (horizontal)", 2], ["al-base", "Alinhar pela base", 2],
["dist-h", "Distribuir na horizontal", 3], ["dist-v", "Distribuir na vertical", 3],
["vistas-x", "Alinhar vistas pelo modelo (na vertical)", 2], ["vistas-y", "Alinhar vistas pelo modelo (na horizontal)", 2],
["agrupar", "Agrupar (Ctrl+G)", 2], ["desagrupar", "Desagrupar (Ctrl+Shift+G)", 1],
["travar", "Travar (cadeado)", 1], ["soltar", "Soltar o cadeado", 1],
["frente", "Trazer para a frente", 1], ["tras", "Enviar para trás", 1],
["apagar", "Apagar (Delete)", 1]
];
var i = {
OPS: h,
ixs: function (j, k) {
var l = j._sel; if (!l || l.id !== k) return [];
var m = j.achar(k), n = m ? m.folha.blocos.length : 0;
return (l.ixs || [l.ix]).filter(function (o) { return o >= 0 && o < n; });
},
selecao: function (j, k, l) {
if (l < 0) return null;
var m = j.achar(k); if (!m || !m.folha.blocos[l]) return { id: k, ix: l };
return { id: k, ix: l, ixs: e().grupoDe(m.folha.blocos, l) };
},
definir: function (j, k, l) {
j._sel = l.length ? { id: k, ix: l[l.length - 1], ixs: l.slice() } : null;
j._marcarSel(k, j._sel ? j._sel.ix : -1); j._pintarProps();
f(l.length ? l.length + (l.length === 1 ? " item selecionado." : " itens selecionados. Arraste para mover todos; botão direito ou Editar para girar, alinhar, agrupar…") : "Nada selecionado.");
},
alternar: function (j, k, l) {
var m = j.achar(k); if (!m) return;
var n = this.ixs(j, k), o = e().grupoDe(m.folha.blocos, l), p = n.indexOf(l) >= 0;
var q = p ? n.filter(function (r) { return o.indexOf(r) < 0; }) : n.concat(o.filter(function (r) { return n.indexOf(r) < 0; }));
this.definir(j, k, q);
},
tudo: function (j, k) { var l = j.achar(k); if (l) this.definir(j, k, l.folha.blocos.map(function (m, n) { return n; })); },
gravar: function (j, k, l, m, n) {
var o = j.achar(k); if (!o) return false;
var p = d(o.folha); p.blocos = l;
j.gravarFolha(o, p);
j._sel = m.length ? { id: k, ix: m[m.length - 1], ixs: m.slice() } : null;
j.pintar(k); j._pintarProps(); if (n) f(n);
return true;
},
executar: function (j, k, l, m) {
var n = j.achar(k), o = e(), p = this; if (!n || !o) return false;
var q = n.folha.blocos, r = this.ixs(j, k), s = h.filter(function (G) { return G[0] === l; })[0];
if (!r.length) { g("Selecione primeiro (clique; Shift+clique soma; Shift+arraste faz a janela)."); return false; }
if (s && r.length < s[2]) { g(s[1] + " precisa de pelo menos " + s[2] + " itens selecionados."); return false; }
var t = r.map(function (G) { return q[G]; }), u = t.filter(function (G) { return G.fixa; }).length;
var v = t.filter(function (G) { return !G.fixa; }), w = o.caixaSel(v.length ? v : t);
var x = !/^(travar|soltar|agrupar|desagrupar|frente|tras|duplicar|repetir)$/.test(l);
if (x && !v.length) { g("Está travado (cadeado). Use Editar › Soltar o cadeado."); return false; }
var y = u && x ? " " + u + " travado(s) ficaram no lugar." : "";
var z = function (G, H) { var I = q.slice(); r.forEach(function (J, K) { I[J] = G[K]; }); return p.gravar(j, k, I, r, H + y); };
var A = function (G) { return t.map(function (H) { return H.fixa ? H : G(H); }); };
if (l === "girar-h" || l === "girar-a") return z(A(function (G) { return o.girar(G, w.cx, w.cy, l === "girar-h" ? -90 : 90); }), "Girado 90°.");
if (l === "girar") {
if (m == null) return this.dialogoGirar(j, k);
var B = parseFloat(String(m).replace(",", ".")); if (!isFinite(B)) { g("Ângulo inválido: digite um número (ex.: 30 ou -45)."); return false; }
return z(A(function (G) { return o.girar(G, w.cx, w.cy, B); }), "Girado " + String(B).replace(".", ",") + "° (anti-horário).");
}
if (l === "espelhar-h" || l === "espelhar-v") return z(A(function (G) { return o.espelhar(G, l === "espelhar-v" ? "v" : "h", w.cx, w.cy); }), "Espelhado.");
if (l === "vistas-x" || l === "vistas-y") {
var C = t.map(function (G) {
if (G.tipo !== "viewport") return null;
if (G.recorte) return { x: G.recorte.x0, y: G.recorte.y0, w: G.recorte.x1 - G.recorte.x0, h: G.recorte.y1 - G.recorte.y0 };
var H = j.desenhoVp(G); return H && H.vb ? H.vb : null;
});
var D = o.alinharModelo(t, C, l === "vistas-y" ? "y" : "x");
if (!D.movidos) { g("Selecione pelo menos duas vistas 2D sem giro e sem cadeado."); return false; }
return z(D.blocos, D.movidos + " vista(s) alinhada(s) pelo modelo" + (D.fora ? "; " + D.fora + " ficou no lugar (girada, travada ou sem desenho)." : "."));
}
if (l.indexOf("al-") === 0) return z(o.alinhar(t, l.slice(3), w), "Alinhado.");
if (l === "dist-h" || l === "dist-v") return z(o.distribuir(t, l === "dist-v" ? "v" : "h"), "Distribuído com o mesmo espaço.");
if (l === "travar" || l === "soltar") return z(t.map(function (G) { var H = d(G); if (l === "travar") H.fixa = true; else delete H.fixa; return H; }), l === "travar" ? "Travado: não move, não gira e não é apagado sem soltar." : "Cadeado solto.");
if (l === "agrupar") return this.gravar(j, k, o.agrupar(q, r, "g" + Date.now().toString(36)), r, "Agrupado: um clique seleciona o grupo.");
if (l === "desagrupar") return this.gravar(j, k, o.desagrupar(q, r), r, "Desagrupado.");
if (l === "frente" || l === "tras") { var E = o.ordem(q, r, l); return this.gravar(j, k, E.blocos, E.ixs, l === "frente" ? "Trazido para a frente." : "Enviado para trás."); }
if (l === "apagar") {
if (u) g(u + " item(ns) travado(s) não foram apagados.");
var F = r.filter(function (G) { return !q[G].fixa; }); if (!F.length) return false;
return this.gravar(j, k, q.filter(function (G, H) { return F.indexOf(H) < 0; }), [], F.length + " item(ns) apagado(s). Ctrl+Z desfaz.");
}
if (l === "duplicar") return this.copias(j, k, 2, 1, 6, 0, true);
if (l === "repetir") { if (m == null) return this.dialogoRepetir(j, k); return this.copias(j, k, m.nx, m.ny, m.dx, m.dy); }
return false;
},
copias: function (j, k, l, m, n, o, p) {
var q = j.achar(k), r = this.ixs(j, k); if (!q || !r.length) return false;
var s = r.map(function (x) { return q.folha.blocos[x]; }).filter(function (x) { return x.tipo !== "viewport" && x.tipo !== "vista"; });
if (!s.length) { g("A vista não se repete aqui: arraste-a outra vez do Navegador."); return false; }
var t = e().repetir(s, l, m, n, p ? 6 : o, "g" + Date.now().toString(36));
if (!t.length) { g("Nada para repetir (ou passa de " + e().TETO_COPIAS + " cópias)."); return false; }
var u = q.folha.blocos.concat(t), v = []; for (var w = q.folha.blocos.length; w < u.length; w++) v.push(w);
return this.gravar(j, k, u, v, p ? "Duplicado (6 mm ao lado)." : t.length + " cópias criadas.");
},
dialogo: function (j, k, l) {
if (!a.UI || !a.UI.modal) return false;
a.UI.modal(j, k, [{ texto: "Cancelar", classe: "ghost", onClick: function () { a.UI.fecharModal(); } },
{ texto: "Aplicar", classe: "primary", onClick: function () { var m = {}; [].forEach.call(document.querySelectorAll("[data-pv-campo]"), function (n) { m[n.getAttribute("data-pv-campo")] = n.value; }); a.UI.fecharModal(); l(m); } }]);
return true;
},
dialogoGirar: function (j, k) {
var l = this;
return this.dialogo("Girar", '<label style="display:block;font-size:13px">Ângulo em graus (positivo = anti-horário)<br><input data-pv-campo="ang" value="45" style="width:120px"></label>', function (m) { l.executar(j, k, "girar", m.ang); });
},
dialogoRepetir: function (j, k) {
var l = this, m = j.achar(k), n = this.ixs(j, k), o = e().caixaSel(n.map(function (q) { return m.folha.blocos[q]; }));
var p = function (q, r, s) { return '<label style="display:inline-block;width:46%;margin:4px 2%;font-size:12.5px">' + r + '<br><input data-pv-campo="' + q + '" value="' + s + '" style="width:100%"></label>'; };
return this.dialogo("Repetir em linha ou grade", p("nx", "Colunas (contando o original)", 3) + p("ny", "Linhas", 1) + p("dx", "Passo horizontal (mm)", Math.round(o.w + 5)) + p("dy", "Passo vertical (mm)", Math.round(o.h + 5)), function (q) {
var r = function (s) { return parseFloat(String(s).replace(",", ".")); };
if (!isFinite(r(q.nx)) || !isFinite(r(q.ny)) || !isFinite(r(q.dx)) || !isFinite(r(q.dy))) { g("Preencha os quatro campos com números."); return; }
l.executar(j, k, "repetir", { nx: r(q.nx), ny: r(q.ny), dx: r(q.dx), dy: r(q.dy) });
});
},
itensMenu: function (j, k) {
var l = this.ixs(j, k).length;
return h.map(function (m) { return { op: m[0], rotulo: m[1], motivo: l < m[2] ? (m[2] > 1 ? "Selecione pelo menos " + m[2] + " itens" : "Selecione um item") : "" }; });
},
menu: function (j, k, l, m) {
var n = j._telas[k], o = this; if (!n) return null;
j._fecharMenu();
var p = document.createElement("div"); p.className = "pv-menu pv-menu-editar"; p.setAttribute("data-pv-menu", "editar");
p.innerHTML = this.itensMenu(j, k).map(function (s) { return '<button type="button" data-pv-op="' + s.op + '"' + (s.motivo ? ' disabled title="' + s.motivo + '"' : "") + ">" + s.rotulo + "</button>"; }).join("") +
'<button type="button" data-pv-op="tudo">Selecionar tudo (Ctrl+A)</button>' + (j._clip ? '<button type="button" data-pv-op="colar">Colar (Ctrl+V)</button>' : "") + '<button type="button" data-pv-op="copiar"' + (this.ixs(j, k).length ? "" : " disabled") + ">Copiar (Ctrl+C)</button>";
var q = n.el.getBoundingClientRect();
p.style.left = (l - q.left + n.el.scrollLeft) + "px"; p.style.top = (m - q.top + n.el.scrollTop + 4) + "px";
n.el.appendChild(p); j._menu = p;
var r = p.getBoundingClientRect();
if (r.bottom > q.bottom - 4) p.style.top = Math.max(n.el.scrollTop + 4, n.el.scrollTop + q.height - r.height - 4) + "px";
if (r.right > q.right - 4) p.style.left = Math.max(n.el.scrollLeft + 4, l - q.left + n.el.scrollLeft - r.width) + "px";
p.addEventListener("click", function (s) {
var t = s.target.closest("[data-pv-op]"); if (!t || t.disabled) return; var u = t.getAttribute("data-pv-op"); j._fecharMenu();
try { n.el.focus({ preventScroll: true }); } catch (v) {}
if (u === "tudo") o.tudo(j, k); else if (u === "colar") j.colarNaFolha(k); else if (u === "copiar") j.copiarSelecao(); else o.executar(j, k, u);
});
return p;
},
botaoBarra: function () { return '<button type="button" data-pv-acao="editar" title="Girar, espelhar, repetir, alinhar, distribuir, agrupar, travar e ordem (Shift+clique soma à seleção)">&#9998;&#8202;<small>Editar &#9662;</small></button>'; },
propsVarios: function (j, k) {
var l = this.ixs(j, k); if (l.length < 2) return null;
var m = this, n = j.achar(k), o = l.map(function (t) { return n.folha.blocos[t]; });
var p = o.filter(function (t) { return t.tipo === "desenho" && t.esp != null; });
var q = [], r = [];
if (p.length) {
q.push({ id: "m:esp", rotulo: "Espessura (todos os traços)", tipo: "lista", valor: "", opcoes: [{ id: "", rotulo: "(várias)" }].concat(["0.13", "0.18", "0.25", "0.35", "0.5", "0.7", "1", "1.4", "2"].map(function (t) { return { id: t, rotulo: t.replace(".", ",") + " mm" }; })) });
q.push({ id: "m:cor", rotulo: "Cor (todos os traços)", tipo: "lista", valor: "", opcoes: [{ id: "", rotulo: "(várias)" }, { id: "#000000", rotulo: "Preto" }, { id: "#ff0000", rotulo: "Vermelho" }, { id: "#0000ff", rotulo: "Azul" }, { id: "#008000", rotulo: "Verde" }, { id: "#ff8c00", rotulo: "Laranja" }, { id: "#808080", rotulo: "Cinza" }] });
}
this.itensMenu(j, k).forEach(function (t) { if (!t.motivo) r.push({ id: "op:" + t.op, rotulo: "", tipo: "botao", rotuloBotao: t.rotulo, fn: function () { m.executar(j, k, t.op); } }); });
var s = []; if (q.length) s.push({ nome: "Gráficos", params: q }); s.push({ nome: "Editar", params: r });
return { daVista: true, semEditarTipo: true, titulo: l.length + " itens da folha", icone: "prancha", secoes: s,
onMudar: function (t, u) {
var v = String(t).slice(2); if (!u || (v !== "esp" && v !== "cor")) return j.propsViewport(k, l[0]);
var w = j.achar(k).folha.blocos.map(function (x, y) { if (l.indexOf(y) < 0 || x.tipo !== "desenho" || x.esp == null) return x; var z = d(x); z[v] = v === "esp" ? +u : String(u); return a.FolhaDesenho.normalizar(z) || x; });
m.gravar(j, k, w, l, "Aplicado a todos.");
return j.propsViewport(k, l[l.length - 1]);
} };
},
tecla: function (j, k, l) {
var m = String(l.key || "").toLowerCase(), n = l.ctrlKey || l.metaKey;
if (!n || l.altKey) return false;
if (m === "a") { this.tudo(j, k); return true; }
if (m === "g") { this.executar(j, k, l.shiftKey ? "desagrupar" : "agrupar"); return true; }
if (m === "d") { this.executar(j, k, "duplicar"); return true; }
return false;
},
ligar: function (j, k, l) {
var m = this, n = null;
function o(q) { return q.target && q.target.closest && (q.target.closest(".pv-barra") || q.target.closest(".pv-menu") || q.target.closest(".pv-edit") || q.target.closest("[data-pv-alca]") || q.target.closest("[data-pv-colh]")); }
function p(q) { q.preventDefault(); q.stopImmediatePropagation(); }
k.addEventListener("pointerdown", function (q) {
var r = j._telas[l];
if (q.button !== 0 || j._editor || j._ferr || o(q) || (r && r.ativa)) return;
var s = j._mm(l, q), t = q.target && q.target.closest ? q.target.closest("[data-pv-bloco]") : null, u = t ? +t.getAttribute("data-pv-bloco") : -1;
var v = q.shiftKey || q.ctrlKey || q.metaKey;
if (v) {
if (!q.target.closest(".pv-papel") || !s) return;
p(q); j._fecharMenu(); try { k.focus({ preventScroll: true }); } catch (z) {}
if (u >= 0) { m.alternar(j, l, u); return; }
n = { modo: "janela", x0: s.x, y0: s.y, x1: s.x, y1: s.y };
try { k.setPointerCapture(q.pointerId); } catch (z) {}
return;
}
var w = m.ixs(j, l);
if (u >= 0 && w.length > 1 && w.indexOf(u) >= 0 && s) {
p(q); try { k.focus({ preventScroll: true }); } catch (z) {}
var x = j.achar(l);
var y = w.filter(function (z) { return x.folha.blocos[z] && !x.folha.blocos[z].fixa; }).map(function (z) { return r.el.querySelector('[data-pv-bloco="' + z + '"]'); }).filter(Boolean);
n = { modo: "mover", x0: s.x, y0: s.y, dx: 0, dy: 0, ixs: w, els: y.map(function (z) { return { e: z, x: parseFloat(z.style.left), y: parseFloat(z.style.top) }; }) };
try { k.setPointerCapture(q.pointerId); } catch (z) {}
}
}, true);
k.addEventListener("pointermove", function (q) {
if (!n) return; var r = j._mm(l, q), s = j._telas[l]; if (!r || !s || !s.papel) return;
q.stopImmediatePropagation();
if (n.modo === "mover") {
n.dx = r.x - n.x0; n.dy = r.y - n.y0;
n.els.forEach(function (v) { v.e.style.left = (v.x + n.dx) + "mm"; v.e.style.top = (v.y + n.dy) + "mm"; });
return;
}
n.x1 = r.x; n.y1 = r.y;
var t = s.papel.querySelector("[data-pv-janela]");
if (!t) { t = document.createElement("div"); t.setAttribute("data-pv-janela", "1"); t.style.cssText = "position:absolute;pointer-events:none;z-index:8;box-sizing:border-box"; s.papel.appendChild(t); }
var u = r.x < n.x0;
t.style.border = (1 / (s.escalaTela || 1)) + "px " + (u ? "dashed #0a8a3a" : "solid #1a6cb5"); t.style.background = u ? "rgba(10,138,58,.08)" : "rgba(26,108,181,.08)";
t.style.left = Math.min(n.x0, r.x) + "mm"; t.style.top = Math.min(n.y0, r.y) + "mm"; t.style.width = Math.abs(r.x - n.x0) + "mm"; t.style.height = Math.abs(r.y - n.y0) + "mm";
}, true);
k.addEventListener("pointerup", function (q) {
if (!n) return; var r = n, s = j._telas[l]; n = null; q.stopImmediatePropagation();
var t = j.achar(l); if (!t) return;
if (r.modo === "janela") {
[].forEach.call(s.el.querySelectorAll("[data-pv-janela]"), function (x) { x.parentNode.removeChild(x); });
if (Math.abs(r.x1 - r.x0) < 1 && Math.abs(r.y1 - r.y0) < 1) return;
var u = e().naJanela(t.folha.blocos, r.x0, r.y0, r.x1, r.y1, r.x1 < r.x0), v = m.ixs(j, l);
u.forEach(function (x) { e().grupoDe(t.folha.blocos, x).forEach(function (y) { if (v.indexOf(y) < 0) v.push(y); }); });
m.definir(j, l, v); return;
}
if (Math.abs(r.dx) < 0.5 && Math.abs(r.dy) < 0.5) return;
var w = t.folha.blocos.map(function (x, y) { return r.ixs.indexOf(y) >= 0 && !x.fixa ? e().mover(x, Math.round(r.dx * 10) / 10, Math.round(r.dy * 10) / 10) : x; });
m.gravar(j, l, w, r.ixs, "Movidos " + r.els.length + " itens.");
}, true);
k.addEventListener("keydown", function (q) {
var r = q.target, s = j._telas[l]; if (r && (r.tagName === "INPUT" || r.tagName === "TEXTAREA" || r.isContentEditable)) return;
if (j._ferr || (s && s.ativa)) return;
if (m.tecla(j, l, q)) p(q);
}, true);
}
};
a.FolhaEditarUI = i;
if (typeof module !== "undefined" && module.exports) module.exports = i;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
