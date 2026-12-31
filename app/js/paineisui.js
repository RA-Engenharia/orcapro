/*RA:cdd69b351082993c6886e3a029201509:1136dd037f1e35a4decfa714a6c98631*/
(function (a) {
"use strict";
var b =
".pn-alca{box-sizing:border-box;outline:none;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none}" +
".pn-alca-h{position:relative;display:block;height:8px;cursor:row-resize;touch-action:none}" +
".pn-alca-h::after{content:\"\";position:absolute;left:50%;top:2px;width:32px;height:4px;margin-left:-16px;border-radius:2px;background:var(--linha-forte)}" +
".pn-alca-h:hover::after,.pn-alca-h:focus-visible::after,.pn-alca-h.pn-ativa::after{background:var(--aco)}" +
".pn-alca:focus-visible{box-shadow:inset 0 0 0 2px var(--aco);border-radius:4px}" +
".pn-alca-v{position:absolute;top:0;bottom:0;width:6px;margin-left:-3px;cursor:col-resize;touch-action:none;z-index:4}" +
".pn-alca-v::after{content:\"\";position:absolute;top:0;bottom:0;left:2px;width:2px;background:transparent}" +
".pn-alca-v:hover::after,.pn-alca-v:focus-visible::after,.pn-alca-v.pn-ativa::after{left:1px;width:4px;background:var(--aco)}" +
".gx>[data-pn-alca=\"gxAltura\"]~[data-pn-alca=\"gxNomes\"]{bottom:8px}" +
".pl-com-indice>[data-pn-alca=\"idxLargura\"]{left:calc(var(--idx-w) + 4px)}" +
".pl-com-indice>[data-pn-alca=\"idxLargura\"]::after{position:sticky;display:block;top:8px;left:auto;margin:0 auto;height:calc(100vh - 120px);width:1px;background:var(--linha)}" +
".pl-com-indice>[data-pn-alca=\"idxLargura\"]:hover::after,.pl-com-indice>[data-pn-alca=\"idxLargura\"]:focus-visible::after,.pl-com-indice>[data-pn-alca=\"idxLargura\"].pn-ativa::after{width:3px;left:auto;background:var(--aco)}" +
"body.pn-redim,body.pn-redim *{cursor:row-resize!important;-webkit-user-select:none;user-select:none}" +
"body.pn-redim.pn-redim-x,body.pn-redim.pn-redim-x *{cursor:col-resize!important}" +
".gx-dica.pn-dica-gx{font-size:12px;font-weight:500;white-space:nowrap}" +
".pn-dica{position:fixed;z-index:9999;pointer-events:none;background:var(--texto);color:var(--surface);font-size:12px;font-weight:500;line-height:1.4;padding:4px 8px;border-radius:6px;white-space:nowrap}" +
".pn-dica[hidden]{display:none}" +
"@media (pointer:coarse){.pn-alca-h::before{content:\"\";position:absolute;left:0;right:0;top:-8px;bottom:-8px}}" +
"@media (max-width:820px){[data-pn-alca=\"gxNomes\"]{display:none}}" +
"@media (max-width:1100px){[data-pn-alca=\"idxLargura\"]{display:none}}";
function c() { return (typeof Paineis !== "undefined" && Paineis && typeof Paineis.limitar === "function") ? Paineis : null; }
function d() { return (typeof CronoExecUI !== "undefined" && CronoExecUI) ? CronoExecUI : null; }
function e(l) {
var m = l && l.defaultView;
if (m && m.App) return m.App;
return (typeof App !== "undefined") ? App : null;
}
function f(l) {
for (var m = l; m && m.nodeType === 1; m = m.parentNode) {
if (m.getAttribute && m.getAttribute("data-pn-alca")) return m;
}
return null;
}
function g(l, m) { return !!(m && l && l.documentElement && l.documentElement.contains(m)); }
function h(l) {
try { return (l && typeof l._gxPaineis === "function") ? l._gxPaineis() : null; } catch (m) { return null; }
}
function i(l, m) { return !!l && Object.prototype.hasOwnProperty.call(l, m); }
function j(l, m) {
var n = c(), o = d();
if (!n || !m) return null;
var p = m.getAttribute("data-pn-alca"), q = m.ownerDocument, r = (q && q.defaultView) || a;
var s = h(l);
if (!s) return null;
var t = l ? l._gx : null;
if (p === "gxAltura" || p === "gxNomes" || p === "hxAltura") {
if (!t || !t.wrap || !o || !g(q, t.wrap)) return null;
}
if (p === "gxAltura") {
if (!t.corpo) return null;
return {
nome: p, eixo: "y",
atual: function () { return t.corpo.offsetHeight || t.caixa || 0; },
ctx: function () {
return { linhas: (t.pro && t.pro.L) ? t.pro.L.length : 0, rowH: o.GX_ROWH, barra: o.GX_BARRA,
janelaAltura: r.innerHeight, cabecalho: o.GX_CABECALHO };
},
aplicar: function (y) {
s.gxAltura = y;
if (t.corpo.style.height !== y + "px") {
t.corpo.style.height = y + "px";
l._gxRemedir("alca");
}
},
padrao: function () {
delete s.gxAltura;
var y = o.ganttProEstado(t.ctx.r, { detalhe: t.ctx.det, abertas: t.ctx.abertas, travado: t.ctx.travado, hoje: t.ctx.hoje, L: t.pro ? t.pro.L : undefined });
var z = y && y.alturaCaixa > 0 ? y.alturaCaixa : o.GX_ALTURA;
t.corpo.style.height = z + "px";
l._gxRemedir("alca");
},
rotulo: function (y) { return "Altura: " + Math.round((y - o.GX_BARRA) / o.GX_ROWH) + " linhas"; },
gantt: t
};
}
if (p === "gxNomes") {
return {
nome: p, eixo: "x",
atual: function () { return (t.pro && t.pro.labelW > 0) ? t.pro.labelW : (t.nomeW || 0); },
ctx: function () { return { larguraWidget: t.wrap.clientWidth, gradeW: (t.pro && t.pro.gradeW > 0) ? t.pro.gradeW : 0 }; },
aplicar: function (y) {
if (s.gxNomes === y && t.pro && t.pro.labelW === y) return;
s.gxNomes = y;
l._gxRemedir("alca");
},
padrao: function () { delete s.gxNomes; l._gxRemedir("alca"); },
rotulo: function (y) { return "Coluna de nomes: " + y + " px"; },
gantt: t
};
}
if (p === "hxAltura") {
return {
nome: p, eixo: "y",
atual: function () { return (t.pro && t.pro.hxAltura > 0) ? t.pro.hxAltura : o.HX_ALTURA; },
ctx: function () { return {}; },
aplicar: function (y) {
if (t.pro && t.pro.hxAltura === y) return;
s.hxAltura = y;
l._gxPintar(false);
},
padrao: function () { delete s.hxAltura; l._gxPintar(false); },
rotulo: function (y) { return "Altura: " + y + " px"; }
};
}
if (p === "fxAltura") {
var u = m.previousElementSibling;
if (!u || !u.classList || !u.classList.contains("fx-plot")) return null;
var v = function () {
var y = u.querySelector(".fx-in");
return (y ? y.offsetHeight : u.scrollHeight) + (o ? o.GX_BARRA : 14);
};
return {
nome: p, eixo: "y",
atual: function () { return u.offsetHeight; },
ctx: function () { return { natural: v() }; },
aplicar: function (y) { s.fxAltura = y; u.style.height = y + "px"; },
padrao: function () {
delete s.fxAltura;
var y = null;
try {
var z = o.fxQuadro({ largura: 1, altura: v() - o.GX_BARRA }, { alcas: true, janelaAltura: r.innerHeight });
var A = /class="fx-plot" style="height:(\d+)px"/.exec(z);
y = A ? Number(A[1]) : null;
} catch (B) { y = null; }
u.style.height = y ? y + "px" : "";
},
rotulo: function (y) { return "Altura: " + y + " px"; }
};
}
if (p === "idxLargura") {
var w = m.parentNode, x = w && w.querySelector ? w.querySelector(".idx-etapas") : null;
if (!x) return null;
return {
nome: p, eixo: "x",
atual: function () { return x.offsetWidth; },
ctx: function () { return {}; },
aplicar: function (y) { s.idxLargura = y; w.style.setProperty("--idx-w", y + "px"); },
padrao: function () { delete s.idxLargura; w.style.removeProperty("--idx-w"); },
rotulo: function (y) { return "Índice de etapas: " + y + " px"; }
};
}
return null;
}
var k = {
CSS: b,
_ar: null,
_dicaT: 0,
instalar: function (l) {
l = l || a.document;
if (!l || !l.addEventListener || l.__pnInstalado) return false;
l.__pnInstalado = true;
var m = this;
try {
if (l.head && !l.getElementById("css-paineis")) {
var n = l.createElement("style"); n.id = "css-paineis"; n.textContent = b; l.head.appendChild(n);
}
} catch (o) {}
l.addEventListener("mousedown", function (o) {
var p = f(o.target);
if (!p || o.button !== 0) return;
if (m._comecar(p, o.clientX, o.clientY, false)) o.preventDefault();
}, true);
l.addEventListener("mousemove", function (o) {
var p = m._ar; if (!p || p.toque) return;
if (o.buttons === 0) { m._soltar(); return; }
m._mover(o.clientX, o.clientY);
}, true);
l.addEventListener("mouseup", function () { if (m._ar && !m._ar.toque) m._soltar(); }, true);
l.addEventListener("touchstart", function (o) {
var p = f(o.target);
if (!p || !o.touches || o.touches.length !== 1) return;
m._comecar(p, o.touches[0].clientX, o.touches[0].clientY, true);
}, true);
l.addEventListener("touchmove", function (o) {
var p = m._ar; if (!p || !p.toque || !o.touches || !o.touches.length) return;
m._mover(o.touches[0].clientX, o.touches[0].clientY);
}, true);
l.addEventListener("touchend", function () { if (m._ar && m._ar.toque) m._soltar(); }, true);
l.addEventListener("touchcancel", function () { if (m._ar && m._ar.toque) m._soltar(); }, true);
l.addEventListener("dblclick", function (o) {
var p = f(o.target);
if (!p) return;
o.preventDefault();
m.padrao(p);
}, true);
l.addEventListener("keydown", function (o) {
var p = f(o.target);
if (p) m._tecla(o, p);
}, true);
return true;
},
_comecar: function (l, m, n, o) {
if (this._ar) return false;
var p = l.ownerDocument, q = p && p.body;
if (q && q.classList && q.classList.contains("gx-arrastando")) return false;
var r = e(p), s = j(r, l);
if (!s) return false;
var t = s.atual();
if (!(t > 0)) return false;
var u = h(r);
this._ar = { a: s, app: r, alca: l, doc: p, nome: s.nome, toque: !!o,
x0: m, y0: n, px: m, py: n, v0: t, v: t, raf: 0,
tinha: i(u, s.nome), antes: u ? u[s.nome] : undefined };
this._marcar(true);
this._dica(this._ar, t);
return true;
},
_marcar: function (l) {
var m = this._ar; if (!m) return;
var n = m.doc && m.doc.body;
if (n && n.classList) {
if (l) { n.classList.add("pn-redim"); if (m.a.eixo === "x") n.classList.add("pn-redim-x"); }
else { n.classList.remove("pn-redim"); n.classList.remove("pn-redim-x"); }
}
if (m.alca && m.alca.classList) { if (l) m.alca.classList.add("pn-ativa"); else m.alca.classList.remove("pn-ativa"); }
},
_mover: function (l, m) {
var n = this._ar; if (!n) return;
n.px = l; n.py = m;
if (n.raf) return;
var o = this, p = (n.doc && n.doc.defaultView) || a;
var q = (typeof p.requestAnimationFrame === "function") ? function (r) { return p.requestAnimationFrame(r); } : function (r) { return setTimeout(r, 16); };
n.raf = q(function () { if (o._ar === n) { n.raf = 0; o._quadro(); } });
},
_quadro: function () {
var l = this._ar, m = c(); if (!l || !m) return;
if (!g(l.doc, l.alca) || (l.a.gantt && l.app && l.app._gx !== l.a.gantt)) {
var n = l.doc.querySelector('[data-pn-alca="' + l.nome + '"]'), o = n ? j(l.app, n) : null;
if (!o) { this._soltar(); return; }
l.alca = n; l.a = o;
this._marcar(true);
}
var p = l.a.eixo === "y" ? (l.py - l.y0) : (l.px - l.x0);
if (!l.passou) { if (Math.abs(p) < 3) return; l.passou = true; }
var q = m.limitar(l.nome, l.v0 + p, l.a.ctx());
if (q == null) return;
if (q !== l.v || l.a.atual() !== q) { l.v = q; l.a.aplicar(q); }
if (l.alca.setAttribute) l.alca.setAttribute("aria-valuenow", String(Math.round(q)));
this._dica(l, q);
},
_soltar: function () {
var l = this._ar; if (!l) return;
if (l.raf) {
var m = (l.doc && l.doc.defaultView) || a;
try { if (typeof m.cancelAnimationFrame === "function") m.cancelAnimationFrame(l.raf); } catch (o) {}
try { clearTimeout(l.raf); } catch (o) {}
l.raf = 0;
this._quadro();
if (this._ar !== l) return;
}
this._marcar(false);
this._ar = null;
this._esconderDica(l);
var n = h(l.app);
if (!l.passou || l.v === l.v0) {
if (n) { if (l.tinha) n[l.nome] = l.antes; else delete n[l.nome]; }
return;
}
this._gravar(l.app, l.alca, l.nome, l.v);
},
_gravar: function (l, m, n, o) {
var p = c(); if (!p || !l) return false;
h(l);
var q = null, r = m && m.ownerDocument, s = (r && r.defaultView) || a;
try { q = s.localStorage; } catch (u) { q = null; }
var t = false;
try { t = p.gravar(q, l._paineisHash, n, o); } catch (u) { t = false; }
if (!t && o !== null) {
try { if (typeof UI !== "undefined" && UI.toast) UI.toast("Não consegui guardar este tamanho neste computador (o armazenamento do navegador está cheio ou bloqueado). Ele vale até você recarregar a página.", "erro"); } catch (u) {}
}
return t;
},
padrao: function (l) {
if (this._ar) { this._marcar(false); this._esconderDica(this._ar); this._ar = null; }
var m = e(l.ownerDocument), n = j(m, l);
if (!n) return false;
n.padrao();
this._gravar(m, l, n.nome, null);
var o = g(l.ownerDocument, l) ? l : l.ownerDocument.querySelector('[data-pn-alca="' + n.nome + '"]');
if (o && o.setAttribute) o.setAttribute("aria-valuenow", String(Math.round(n.atual())));
return true;
},
_tecla: function (l, m) {
var n = l.key;
if (n !== "ArrowUp" && n !== "ArrowDown" && n !== "ArrowLeft" && n !== "ArrowRight" && n !== "Home" && n !== "End" && n !== "Enter") return;
if (l.ctrlKey || l.altKey || l.metaKey || l.shiftKey) return;
l.preventDefault();
if (l.stopPropagation) l.stopPropagation();
if (n === "Enter") { this.padrao(m); return; }
var o = c(), p = e(m.ownerDocument), q = j(p, m);
if (!o || !q) return;
var r = q.atual(), s = o.passoTeclado(q.nome, n, r, q.ctx());
if (s == null || !(s > 0) || s === r) { this._dicaTecla(m, q, r); return; }
q.aplicar(s);
this._gravar(p, m, q.nome, s);
m.setAttribute("aria-valuenow", String(Math.round(s)));
this._dicaTecla(m, q, s);
},
_dica: function (l, m) {
var n = l.a.rotulo(m), o = l.doc, p = l.a.gantt;
if (p && p.dica && p.wrap) {
var q = p.dica, r = p.wrap.getBoundingClientRect(), s, t;
if (q.classList) q.classList.add("pn-dica-gx");
q.style.background = "";
q.textContent = n;
q.hidden = false;
t = q.offsetWidth || 160; s = q.offsetHeight || 24;
var u, v;
if (l.nome === "gxNomes") {
u = (p.pro && p.pro.labelW ? p.pro.labelW : 0) + 10;
v = Math.max(4, (l.py || r.top) - r.top - s / 2);
} else {
var w = p.corpo ? p.corpo.getBoundingClientRect() : r;
u = Math.max(4, Math.min(r.width - t - 4, (l.px != null ? l.px : r.left + r.width / 2) - r.left - t / 2));
v = w.bottom - r.top + 8 + 6;
}
q.style.left = Math.round(u) + "px";
q.style.top = Math.round(v) + "px";
return;
}
var x = this._dicaEl(o);
if (!x) return;
x.textContent = n;
x.hidden = false;
var y = l.alca.getBoundingClientRect();
var z = l.px != null ? l.px : y.left + y.width / 2, A = l.py != null ? l.py : y.top;
x.style.left = Math.round(z + 14) + "px";
x.style.top = Math.round(Math.max(4, A - 30)) + "px";
},
_dicaEl: function (l) {
if (!l || !l.body) return null;
var m = l.getElementById("pn-dica");
if (!m) {
m = l.createElement("div"); m.id = "pn-dica"; m.className = "pn-dica"; m.hidden = true;
m.setAttribute("role", "status");
l.body.appendChild(m);
}
return m;
},
_esconderDica: function (l) {
var m = l && l.a && l.a.gantt;
if (m && m.dica) { m.dica.hidden = true; if (m.dica.classList) m.dica.classList.remove("pn-dica-gx"); }
var n = l && l.doc ? l.doc.getElementById("pn-dica") : null;
if (n) n.hidden = true;
},
_dicaTecla: function (l, m, n) {
var o = this, p = l.ownerDocument, q = l.getBoundingClientRect();
var r = { a: m, alca: l, doc: p, nome: m.nome, px: q.left + q.width / 2, py: q.top + q.height / 2 };
this._dica(r, n);
if (this._dicaT) clearTimeout(this._dicaT);
this._dicaT = setTimeout(function () { o._dicaT = 0; if (!o._ar) o._esconderDica(r); }, 1500);
},
ligarGantt: function (l, m) {
var n = c(), o = d(); if (!n || !o || !m || !m.wrap || !m.wrap.querySelector) return;
var p = (m.wrap.ownerDocument && m.wrap.ownerDocument.defaultView) || a;
var q = m.wrap.querySelector('[data-pn-alca="gxAltura"]');
if (q) {
var r = n.faixa("gxAltura", { linhas: (m.pro && m.pro.L) ? m.pro.L.length : 0, rowH: o.GX_ROWH, barra: o.GX_BARRA, janelaAltura: p.innerHeight, cabecalho: o.GX_CABECALHO });
if (r) { q.setAttribute("aria-valuemin", String(r.min)); q.setAttribute("aria-valuemax", String(r.max)); }
if (m.caixa > 0) q.setAttribute("aria-valuenow", String(Math.round(m.caixa)));
}
var s = m.wrap.querySelector('[data-pn-alca="gxNomes"]');
if (s) {
var t = n.faixa("gxNomes", { larguraWidget: m.wrap.clientWidth, gradeW: (m.pro && m.pro.gradeW) || 0 });
if (t) { s.setAttribute("aria-valuemin", String(t.min)); s.setAttribute("aria-valuemax", String(t.max)); }
if (m.pro && m.pro.labelW > 0) s.setAttribute("aria-valuenow", String(Math.round(m.pro.labelW)));
}
var u = this._ar;
if (u && u.a && u.a.gantt && u.a.gantt !== m) {
var v = m.wrap.querySelector('[data-pn-alca="' + u.nome + '"]'), w = v ? j(l, v) : null;
if (w) { u.alca = v; u.a = w; this._marcar(true); }
}
}
};
a.PaineisUI = k;
if (typeof module !== "undefined" && module.exports) module.exports = k;
if (a.document && a.document.addEventListener) {
if (a.document.readyState === "loading") a.document.addEventListener("DOMContentLoaded", function () { k.instalar(a.document); });
else k.instalar(a.document);
}
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
