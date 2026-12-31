/*RA:a95d7019824542e0b18a1d423a1d731f:dfd6f27cb64ba29c88e6a571dbbdc3a5*/
(function (a) {
"use strict";
function b() { return a.Bim2D || null; }
function c() { var l = a.BimModeloVista; return l && l.estado ? l : null; }
function d() { return a.document || null; }
function e(l) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(l); } catch (m) {} }
function f(l, m) { try { if (a.UI && a.UI.toast) a.UI.toast(l, m || "info"); } catch (n) {} }
function g(l, m) { var n = parseFloat(String(l == null ? "" : l).replace(",", ".")); return isFinite(n) ? n : m; }
function h(l, m) { return (Math.round(l * Math.pow(10, m)) / Math.pow(10, m)).toFixed(m).replace(".", ","); }
var i = "http://www.w3.org/2000/svg";
var j = Math.PI / 180;
var k = {
ligado: true,
_on: function () {
if (!this.ligado) return false;
try { return !!(a.BimPrevia && a.BimPrevia.hidro && a.BimPrevia.hidro()); } catch (l) { return false; }
},
_sel: null,
_arr: null,
obj: function (l) {
l = l || this._sel; if (!l) return null;
var m = b(); if (!m) return null;
if (l.k === "corte") {
var n = m.estado().cortes.filter(function (q) { return q.id === l.id; })[0];
if (!n) return null;
return { tipo: "linha", L: n, nome: "Corte " + n.letra, vistaId: m.idCorte(n.id), salvar: function () { m._gravar(); }, raw: n };
}
var o = c(), p = o ? o.estado().vistas[l.id] : null;
if (!p) return null;
if (p.tipo === "chamada" && p.ret) return { tipo: "ret", R: p.ret, nome: p.nome || "Detalhe", vistaId: l.id, salvar: function () { o.gravar(); }, raw: p };
if (p.linha) return { tipo: "linha", L: p.linha, ponto: p.ponto || null, nome: p.nome || "Vista", vistaId: l.id, salvar: function () { o.gravar(); }, raw: p, elevacao: p.tipo === "elevacao" };
return null;
},
_olhar: function (l) { var m = l.bx - l.ax, n = l.bz - l.az, o = Math.sqrt(m * m + n * n) || 1, p = n / o, q = -m / o; return l.inv ? [-p, -q] : [p, q]; },
_centro: function (l) { return l.ponto ? [l.ponto.x, l.ponto.z] : [(l.L.ax + l.L.bx) / 2, (l.L.az + l.L.bz) / 2]; },
angulo: function (l) { l = l || this.obj(); if (!l || l.tipo !== "linha") return null; var m = Math.atan2(l.L.bz - l.L.az, l.L.bx - l.L.ax) / j; return ((m % 360) + 360) % 360; },
comprimento: function (l) { l = l || this.obj(); if (!l || l.tipo !== "linha") return null; return Math.sqrt((l.L.bx - l.L.ax) * (l.L.bx - l.L.ax) + (l.L.bz - l.L.az) * (l.L.bz - l.L.az)); },
girarPara: function (l, m) {
m = m || this.obj(); if (!m || m.tipo !== "linha") return false;
var n = this._centro(m), o = m.L, p = [(o.ax + o.bx) / 2, (o.az + o.bz) / 2], q = this.comprimento(m) / 2, r = l * j, s = [Math.cos(r), Math.sin(r)];
var t = Math.atan2(o.bz - o.az, o.bx - o.ax), u = r - t, v = p[0] - n[0], w = p[1] - n[1];
var x = [n[0] + v * Math.cos(u) - w * Math.sin(u), n[1] + v * Math.sin(u) + w * Math.cos(u)];
o.ax = x[0] - s[0] * q; o.az = x[1] - s[1] * q; o.bx = x[0] + s[0] * q; o.bz = x[1] + s[1] * q;
return true;
},
girar90: function () {
var l = this.obj(); if (!l || l.tipo !== "linha") return false;
this.girarPara(this.angulo(l) + 90, l);
this.aplicar(l, "Marca girada 90° (" + h(this.angulo(l), 0) + "°); a vista foi refeita.");
return true;
},
inverter: function () {
var l = this.obj(); if (!l || l.tipo !== "linha") return false;
l.L.inv = !l.L.inv;
this.aplicar(l, "Olhar invertido; a vista foi refeita.");
return true;
},
aplicar: function (l, m) {
var n = b(); l = l || this.obj(); if (!l || !n) return false;
try { l.salvar(); } catch (o) {}
Object.keys(n._cache).forEach(function (o) {
var p = n.def(o); if (!p || p.tipo === "desenho") return;
if (o === l.vistaId) n.atualizar(o); else n.redesenhar(o, false);
});
try { n._avisarMudou(); } catch (o) {}
this._pintarProps();
if (m) e(m);
return true;
},
selecionar: function (l, m, n) {
this._sel = l ? { k: l, id: m, vista: n } : null;
if (l) { try { if (a.BIM && a.BIM.selecionar) a.BIM.selecionar([]); } catch (s) {} try { var o = a.BimAnot2DUI; if (o && (o._sels || []).length) o._sels = []; } catch (s) {} }
var p = b(); if (!p) return;
Object.keys(p._cache).forEach(function (s) { k.aposDesenhar(s); });
if (this._sel) {
var q = this.obj();
e((q ? q.nome : "Marca") + " selecionada: arraste para mover, alças nas pontas, ⇅ inverte, ↻ ou Espaço gira; duplo clique abre a vista; Delete apaga.");
this._pintarProps();
} else {
try { var r = a.BimShell; if (r && r._estado && r._estado.props && r._estado.props.daMarca) r.pintarProps(null); } catch (s) {}
}
},
aposDesenhar: function (l) {
var m = b(), n = m && m._cache[l]; if (!n || !n.svg) return;
var o = n.svg.querySelector("g.mc-sel");
if (o) o.parentNode.removeChild(o);
var p = this._sel; if (!p || p.vista !== l) return;
var q = this.obj(); if (!q) { this._sel = null; return; }
var r = d(), s = n.svg.getScreenCTM(), t = s ? 1 / Math.max(1e-9, Math.sqrt(s.a * s.a + s.b * s.b)) : 0.01;
o = r.createElementNS(i, "g"); o.setAttribute("class", "mc-sel"); n.svg.appendChild(o);
var u = function (P, Q, R) { var S = r.createElementNS(i, P); for (var T in Q) if (Q.hasOwnProperty(T)) S.setAttribute(T, Q[T]); if (R) S.textContent = R; o.appendChild(S); return S; };
var v = "#1a6cb5";
if (q.tipo === "ret") {
var w = q.R, x = Math.min(w.x0, w.x1), y = Math.min(w.y0, w.y1), z = Math.max(w.x0, w.x1), A = Math.max(w.y0, w.y1);
u("rect", { x: x, y: y, width: z - x, height: A - y, fill: "rgba(26,108,181,0.06)", stroke: v, "stroke-width": 2 * t, "data-mc-alca": "mover", style: "cursor:move" });
[[x, y, "c00"], [z, y, "c10"], [x, A, "c01"], [z, A, "c11"]].forEach(function (P) {
u("rect", { x: P[0] - 4 * t, y: P[1] - 4 * t, width: 8 * t, height: 8 * t, fill: "#fff", stroke: v, "stroke-width": 1.5 * t, "data-mc-alca": P[2], style: "cursor:nwse-resize" });
});
return;
}
var B = q.L, C = [B.ax, B.az], D = [B.bx, B.bz], E = this.comprimento(q) || 1, F = [(D[0] - C[0]) / E, (D[1] - C[1]) / E], G = this._olhar(B);
var H = [(C[0] + D[0]) / 2, (C[1] + D[1]) / 2], I = B.prof > 0 ? B.prof : Math.min(Math.max(E, 2), 8);
var J = [C[0] + G[0] * I, C[1] + G[1] * I], K = [D[0] + G[0] * I, D[1] + G[1] * I];
u("path", { d: "M" + C[0] + " " + C[1] + "L" + D[0] + " " + D[1] + "L" + K[0] + " " + K[1] + "L" + J[0] + " " + J[1] + "Z", fill: "rgba(26,108,181,0.07)", stroke: v, "stroke-width": 1 * t, "stroke-dasharray": (5 * t) + " " + (3 * t), "pointer-events": "none" });
u("line", { x1: C[0], y1: C[1], x2: D[0], y2: D[1], stroke: "rgba(26,108,181,0.35)", "stroke-width": 10 * t, "stroke-linecap": "round", "data-mc-alca": "mover", style: "cursor:move" });
u("line", { x1: C[0], y1: C[1], x2: D[0], y2: D[1], stroke: v, "stroke-width": 2 * t, "pointer-events": "none" });
[[C, "a"], [D, "b"]].forEach(function (P) { u("circle", { cx: P[0][0], cy: P[0][1], r: 5 * t, fill: "#fff", stroke: v, "stroke-width": 2 * t, "data-mc-alca": P[1], style: "cursor:ew-resize" }); });
var L = [H[0] + G[0] * I, H[1] + G[1] * I];
u("rect", { x: L[0] - 5 * t, y: L[1] - 5 * t, width: 10 * t, height: 10 * t, fill: "#fff", stroke: v, "stroke-width": 2 * t, "data-mc-alca": "prof", style: "cursor:ns-resize" });
u("text", { x: L[0] + 8 * t, y: L[1] + 4 * t, "font-size": 11 * t, fill: v, "pointer-events": "none" }, B.prof > 0 ? "prof. " + h(B.prof, 2) + " m" : "prof. sem limite");
var M = Math.min(E / 2, 70 * t), N = [H[0] + F[0] * M - G[0] * 18 * t, H[1] + F[1] * M - G[1] * 18 * t];
u("circle", { cx: N[0], cy: N[1], r: 8 * t, fill: "#fff", stroke: v, "stroke-width": 1.5 * t, "data-mc-alca": "girar", style: "cursor:grab" });
u("text", { x: N[0], y: N[1] + 4 * t, "font-size": 12 * t, "text-anchor": "middle", fill: v, "pointer-events": "none" }, "↻");
var O = [H[0] - G[0] * 18 * t, H[1] - G[1] * 18 * t];
u("circle", { cx: O[0], cy: O[1], r: 8 * t, fill: "#fff", stroke: v, "stroke-width": 1.5 * t, "data-mc-alca": "inverter", style: "cursor:pointer" });
u("text", { x: O[0], y: O[1] + 4 * t, "font-size": 12 * t, "text-anchor": "middle", fill: v, "pointer-events": "none" }, "⇅");
},
_pintarProps: function () {
var l = a.BimShell, m = this.obj(), n = this; if (!l || !l.pintarProps || !m) return;
var o = b(), p = [];
if (m.tipo === "linha") p.push({ nome: "Marca", params: [
{ id: "mc:ang", rotulo: "Ângulo", unidade: "°", tipo: "numero", passo: 1, valor: Math.round(this.angulo(m) * 10) / 10 },
{ id: "mc:L", rotulo: "Comprimento", unidade: "m", tipo: "numero", passo: 0.1, valor: Math.round(this.comprimento(m) * 1000) / 1000 },
{ id: "mc:prof", rotulo: "Profundidade (0 = sem limite)", unidade: "m", tipo: "numero", passo: 0.5, valor: m.L.prof || 0 },
{ id: "mc:inv", rotulo: "Olhar para o outro lado", tipo: "sim-nao", valor: !!m.L.inv }
] });
p.push({ nome: "Vista", params: [
{ id: "mc:ir", rotulo: "Vista", tipo: "botao", rotuloBotao: "Ir para a vista", fn: function () { n.irParaVista(); } },
{ id: "mc:apagar", rotulo: "Apagar", tipo: "botao", rotuloBotao: "Apagar (Delete)", fn: function () { n.apagar(); } }
] });
l.pintarProps({ daMarca: true, semEditarTipo: true, titulo: m.nome, icone: "corte", secoes: p,
onMudar: function (q, r) {
var s = n.obj(); if (!s || s.tipo !== "linha") return null;
if (q === "mc:ang") n.girarPara(g(r, n.angulo(s)), s);
else if (q === "mc:L") { var t = Math.max(0.3, g(r, n.comprimento(s))) / 2, u = [(s.L.ax + s.L.bx) / 2, (s.L.az + s.L.bz) / 2], v = n.angulo(s) * j; s.L.ax = u[0] - Math.cos(v) * t; s.L.az = u[1] - Math.sin(v) * t; s.L.bx = u[0] + Math.cos(v) * t; s.L.bz = u[1] + Math.sin(v) * t; }
else if (q === "mc:prof") s.L.prof = Math.max(0, g(r, 0));
else if (q === "mc:inv") s.L.inv = !!r && r !== "false";
else return null;
n.aplicar(s, "Marca alterada; a vista foi refeita.");
return null;
} });
},
irParaVista: function () { var l = this.obj(), m = b(); if (!l || !m) return false; var n = l.vistaId; this.selecionar(null); m.abrir(n); return true; },
apagar: function () {
var l = this._sel, m = b(), n = c(), o = this; if (!l || !m) return false;
if (l.k === "corte") {
var p = m.estado().cortes.filter(function (q) { return q.id === l.id; })[0]; if (!p || !m._pedirExclusao) return false;
m._pedirExclusao(p);
} else { if (!n || !n.pedirExclusao || !n.estado().vistas[l.id]) return false; n.pedirExclusao(l.id); }
setTimeout(function () {
var q = d(), r = q ? q.querySelectorAll(".modal .btn.danger, .modal button.danger, [role=dialog] button.danger") : [], s = r[r.length - 1];
if (s && s.focus) s.focus();
if (s) s.addEventListener("click", function () { setTimeout(function () { if (o._sel && o._sel.id === l.id && !o._existe(l)) o.selecionar(null); }, 0); });
}, 30);
return true;
},
_existe: function (l) { var m = b(), n = c(); return l.k === "corte" ? !!m && m.estado().cortes.some(function (o) { return o.id === l.id; }) : !!n && !!n.estado().vistas[l.id]; },
_vistaDe: function (l) {
var m = b(); if (!m || !l) return null;
var n = Object.keys(m._cache);
for (var o = 0; o < n.length; o++) { var p = m._cache[n[o]]; if (p && p.el && p.el.contains(l)) return n[o]; }
return null;
},
_marca: function (l) {
if (!l || !l.closest) return null;
var m = l.closest("[data-d2-corte],[data-d2-vista]"); if (!m || !m.closest(".d2-vista-tela")) return null;
return m.hasAttribute("data-d2-corte") ? { k: "corte", id: m.getAttribute("data-d2-corte") } : { k: "p6", id: m.getAttribute("data-d2-vista") };
},
_ocupado: function () {
try {
var l = b(); if (l && l._pick) return true;
if (a.BimAnot2DUI && a.BimAnot2DUI._f) return true;
if (a.BimPlantaModelar && a.BimPlantaModelar.ocupado && a.BimPlantaModelar.ocupado()) return true;
if (a.BimModeloVista && a.BimModeloVista._pick) return true;
if (a.BimFita && a.BimFita._m2) return true;
} catch (m) {}
return false;
},
_pt: function (l, m) { var n = b(); return n ? n._ptSvg(l, m) : null; },
_parar: function (l) { l.preventDefault(); l.stopPropagation(); if (l.stopImmediatePropagation) l.stopImmediatePropagation(); },
_down: function (l) {
if (!this._on() || l.button !== 0) return;
var m = l.target, n = m && m.closest ? m.closest("[data-mc-alca]") : null;
if (n && this._sel) {
this._parar(l);
var o = n.getAttribute("data-mc-alca");
if (o === "inverter") { this.inverter(); return; }
this._iniciar(o, l);
return;
}
var p = this._marca(m);
if (p && !this._ocupado()) {
var q = this._vistaDe(m); if (!q) return;
this._parar(l);
if (!this._sel || this._sel.id !== p.id || this._sel.vista !== q) this.selecionar(p.k, p.id, q);
this._iniciar("mover", l);
return;
}
if (this._sel && m && m.closest && m.closest(".d2-vista-tela")) this.selecionar(null);
},
_iniciar: function (l, m) {
var n = this.obj(); if (!n) return;
var o = this._pt(this._sel.vista, m); if (!o) return;
this._arr = { tipo: l, p0: o, x0: m.clientX, y0: m.clientY, moveu: false, L0: n.L ? JSON.parse(JSON.stringify(n.L)) : null, R0: n.R ? JSON.parse(JSON.stringify(n.R)) : null, ponto0: n.ponto ? { x: n.ponto.x, z: n.ponto.z } : null };
},
_move: function (l) {
var m = this._arr; if (!m || !this._sel) return;
if (!m.moveu && Math.abs(l.clientX - m.x0) + Math.abs(l.clientY - m.y0) < 3) return;
m.moveu = true; this._parar(l);
var n = this.obj(), o = this._pt(this._sel.vista, l); if (!n || !o) return;
var p = o[0] - m.p0[0], q = o[1] - m.p0[1], r = m.L0, s = m.R0;
if (n.tipo === "ret") {
var t = n.R;
if (m.tipo === "mover") { t.x0 = s.x0 + p; t.x1 = s.x1 + p; t.y0 = s.y0 + q; t.y1 = s.y1 + q; }
else if (/^c[01][01]$/.test(m.tipo)) {
var u = [Math.min(s.x0, s.x1), Math.max(s.x0, s.x1)], v = [Math.min(s.y0, s.y1), Math.max(s.y0, s.y1)], w = +m.tipo[1], x = +m.tipo[2];
u[w] = o[0]; v[x] = o[1]; t.x0 = Math.min(u[0], u[1]); t.x1 = Math.max(u[0], u[1]); t.y0 = Math.min(v[0], v[1]); t.y1 = Math.max(v[0], v[1]);
}
} else {
var y = n.L, z = Math.sqrt((r.bx - r.ax) * (r.bx - r.ax) + (r.bz - r.az) * (r.bz - r.az)) || 1, A = [(r.bx - r.ax) / z, (r.bz - r.az) / z];
if (m.tipo === "mover") {
y.ax = r.ax + p; y.az = r.az + q; y.bx = r.bx + p; y.bz = r.bz + q;
if (n.ponto && m.ponto0) { n.ponto.x = m.ponto0.x + p; n.ponto.z = m.ponto0.z + q; }
} else if (m.tipo === "a" || m.tipo === "b") {
var B = m.tipo === "a" ? [r.bx, r.bz] : [r.ax, r.az], C = m.tipo === "a" ? -1 : 1;
var D = Math.max(0.3, ((o[0] - B[0]) * A[0] + (o[1] - B[1]) * A[1]) * C);
if (m.tipo === "a") { y.ax = B[0] - A[0] * D; y.az = B[1] - A[1] * D; } else { y.bx = B[0] + A[0] * D; y.bz = B[1] + A[1] * D; }
} else if (m.tipo === "prof") {
var E = this._olhar(r), F = [(r.ax + r.bx) / 2, (r.az + r.bz) / 2], G = (o[0] - F[0]) * E[0] + (o[1] - F[1]) * E[1];
y.prof = G < 0.3 ? 0.3 : Math.round(G * 100) / 100;
} else if (m.tipo === "girar") {
var H = n.ponto && m.ponto0 ? [m.ponto0.x, m.ponto0.z] : [(r.ax + r.bx) / 2, (r.az + r.bz) / 2];
var I = Math.atan2(o[1] - H[1], o[0] - H[0]) / j;
if (!l.shiftKey) I = Math.round(I / 15) * 15;
y.ax = r.ax; y.az = r.az; y.bx = r.bx; y.bz = r.bz;
this.girarPara(I, n);
}
}
var J = this, K = this._sel.vista;
if (!this._raf) this._raf = (a.requestAnimationFrame || function (L) { return setTimeout(L, 16); })(function () { J._raf = null; var L = b(); if (L) L.redesenhar(K, false); });
},
_up: function (l) {
var m = this._arr; if (!m) return;
this._arr = null; this._parar(l);
if (!m.moveu) return;
var n = this.obj(); if (!n) return;
var o = { mover: "Marca movida", a: "Marca alongada/encurtada", b: "Marca alongada/encurtada", prof: "Profundidade da vista alterada", girar: "Marca girada (" + h(this.angulo(n) || 0, 0) + "°)" }[m.tipo] || "Marca alterada";
this.aplicar(n, o + "; a vista foi refeita.");
},
_dbl: function (l) {
if (!this._on()) return;
if (this._sel && l.target && l.target.closest && l.target.closest(".mc-sel")) { this._parar(l); this.irParaVista(); return; }
var m = this._marca(l.target); if (!m || this._ocupado()) return;
var n = this._vistaDe(l.target); if (!n) return;
this._parar(l);
this.selecionar(m.k, m.id, n);
this.irParaVista();
},
_ctx: function (l) {
if (!this._on()) return;
var m = this._marca(l.target); if (!m) return;
var n = this._vistaDe(l.target); if (!n) return;
this._parar(l);
this.selecionar(m.k, m.id, n);
var o = this, p = this.obj(), q = a.BimFita;
var r = [{ tit: p ? p.nome : "Marca" }, { id: "mc-ir", rot: "Ir para a vista", fn: function () { o.irParaVista(); } }];
if (p && p.tipo === "linha") r.push({ id: "mc-inv", rot: "Inverter o olhar", fn: function () { o.inverter(); } }, { id: "mc-girar", rot: "Girar 90°", dir: "Espaço", fn: function () { o.girar90(); } });
r.push({ id: "mc-apagar", rot: "Apagar", dir: "Delete", fn: function () { o.apagar(); } });
var s = l.clientX, t = l.clientY;
if (q && q._abrirMenu) q._abrirMenu({ getBoundingClientRect: function () { return { left: s, top: t, bottom: t, right: s }; }, contains: function () { return false; } }, r, "marca");
},
_tecla: function (l) {
if (!this._sel || !this._on()) return;
var m = l.target || {};
if (/^(INPUT|TEXTAREA|SELECT)$/.test(m.tagName || "") || m.isContentEditable) return;
if (l.key === " " || l.code === "Space") { if (this.obj() && this.obj().tipo === "linha") { this._parar(l); this.girar90(); } return; }
if (d().querySelector(".modal-bg, .modal-overlay, [role=dialog][aria-modal=true]")) return;
if (l.key === "Delete" || l.key === "Del") { if (this.apagar()) this._parar(l); return; }
if (l.key === "Escape") this.selecionar(null);
},
instalar: function () {
var l = d(); if (!l || this._instalado) return;
this._instalado = true;
var m = this;
l.addEventListener("pointerdown", function (n) { m._down(n); }, true);
l.addEventListener("pointermove", function (n) { m._move(n); }, true);
l.addEventListener("pointerup", function (n) { m._up(n); }, true);
l.addEventListener("dblclick", function (n) { m._dbl(n); }, true);
l.addEventListener("contextmenu", function (n) { m._ctx(n); }, true);
l.addEventListener("keydown", function (n) { m._tecla(n); }, true);
}
};
if (typeof document !== "undefined") k.instalar();
a.BimMarcaCorte = k;
if (typeof module !== "undefined" && module.exports) module.exports = k;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
