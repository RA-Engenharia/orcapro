/*RA:2d035cebfafcd063c5ab7e0da7488b33:6e8619007c2bbc2609d193066985bf25*/
(function (a) {
"use strict";
function b() { return a.BIM || null; }
function c() { return a.BimApoiar || null; }
function d() { return a.BimElevarUI || null; }
function e(k) { return Array.isArray(k) ? k : []; }
function f(k) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(k); } catch (l) {} }
function g(k, l) { try { if (a.UI && a.UI.toast) a.UI.toast(k, l || "info"); } catch (m) {} }
var h = 10;
var i = 220;
var j = {
levarRede: true,
_on: false, _passo: null, _ids: [], _uids: [], _excluir: [], _caixa: null, _down: null, _tPrev: 0, _rot: null, _fn: null, _ultimo: null, _hoverUid: null,
estado: function () { var k = b(), l = null; try { l = k && k.editarEstado ? k.editarEstado() : null; } catch (m) { l = null; } return l ? l.estado : null; },
ativo: function () { return this._on; },
passo: function () { return this._passo; },
iniciar: function () {
var k = b(), l = this.estado(), m = c();
if (!m || !k || !l || !k.apoiarCanvas || !k.apoiarCanvas()) { f("Abra o editor do modelo (3D) para usar o Apoiar em…."); return false; }
if (this._on) this._desarmar();
var n = d(), o = n && n.selecao ? n.selecao() : [];
this._armar();
if (o.length && this._escolher(o)) return true;
this._passo = "peca";
f("Apoiar em…: clique a peça que vai subir ou descer (Esc cancela).");
return true;
},
_escolher: function (k) {
var l = c(), m = b(), n = this.estado();
var o = l.expandir(n, k), p = o.ids.map(function (t) { return "edit:" + t; });
var q = m.apoiarCaixa(p);
if (!q) { f("Apoiar em…: não achei a peça no 3D (ela está oculta?). Clique outra peça."); return false; }
this._ids = o.ids; this._uids = p; this._caixa = q;
var r = p.slice(), s = this._presos(n, o.ids);
s.forEach(function (t) { r.push("edit:" + t); });
this._excluir = r;
m.apoiarFantasma(p);
this._passo = "apoio";
f("Apoiar em…: clique a superfície onde a peça vai apoiar — laje, forro, telhado, piso ou outra peça (Esc cancela)." + (o.expandiu ? " O componente vai inteiro (" + o.ids.length + " partes)." : ""));
return true;
},
_presos: function (k, l) {
var m = a.BimAlinharInst, n = {};
if (!m || !m.alinhar) return [];
e(k && k.familias).forEach(function (o) {
if (!o || l.indexOf(String(o.id)) < 0 || !o.famId) return;
try { var p = m.alinhar(k, String(o.id), { x: 0, z: 0 }, o); (p && p.presos ? p.presos : []).forEach(function (q) { n[String(q)] = 1; }); } catch (q) {}
});
return Object.keys(n);
},
avaliar: function (k, l) {
var m = b(), n = c(), o = this.estado();
var p = m.pontoNaTela ? m.pontoNaTela(k, l) : null;
if (!p || !p.uid) return { ok: false, vazio: true, erro: "Clique numa superfície do modelo." };
if (this._excluir.indexOf(p.uid) >= 0) return { ok: false, uid: p.uid, erro: "A peça não pode apoiar em si mesma (nem nos tubos ligados a ela): clique em outra superfície." };
var q = this._caixa, r = { alvo: p.uid, excluir: this._excluir };
var s = n.amostrar(m.apoiarRaios(n.pontosFinos(q), { soUid: p.uid }), r);
var t = n.cotaApoio(s, { yClique: p.p && p.p.length > 1 ? p.p[1] : null });
if (t.ok && !t.deClique && t.spread > n.TOL_INCL) {
var u = Math.max(q.max[0] - q.min[0], q.max[2] - q.min[2]) / 8, v, w;
for (v = 0; v < 4; v++) {
w = s.filter(function (z) { return z.y === t.cota; })[0]; if (!w) break;
var x = n.vizinhos(w, u, q); u = x.passo;
s = s.concat(n.amostrar(m.apoiarRaios(x.pontos, { soUid: p.uid }), r)); t = n.cotaApoio(s, { yClique: t.cota });
}
}
if (!t.ok) return { ok: false, uid: p.uid, erro: t.erro };
var y = n.planejar(o, this._ids, t.cota, this._caixa.min[1]);
return { ok: y.ok, ja: !!y.ja, uid: p.uid, nome: p.nome, r: t, pl: y, texto: y.rotulo, avisos: t.avisos, erro: y.ok ? null : y.erro };
},
aplicar: function (k, l, m) {
var n = this.avaliar(k, l);
if (!n.ok) { f("Apoiar em…: " + (n.erro || "não deu para apoiar.")); if (!n.vazio && !n.ja) g(n.erro || "Não deu para apoiar.", "aviso"); return n; }
var o = d(), p = a.BimElevar, q = b(), r = this.estado(), s = this._presos(r, this._ids), t = a.BimVinculosUI;
var u = !!(t && (!t.ligado() || t.sozinho(m)));
var v = p.opFinal(r, n.pl.plano, { solto: u, novoId: o.novoId, pedido: "Apoiar em…" });
if (!v.op) { f("Apoiar em…: o editor recusou a mudança."); return { ok: false, erro: "sem op" }; }
var w = this.levarRede ? c().levarRede(r, this._ids, n.pl.dy, { I: a.BimInst, avaliar: function (F, G, H) { return q.familiaAvaliar(F, G, H); } }) : { ops: [], ajustados: 0, esticados: 0, deslocados: 0, acessorios: 0, avisos: [] };
var x = v.op.op === "lote" ? v.op.ops.slice() : [v.op], y = { op: "lote", id: o.novoId("l"), origem: "modificar", pedido: ("Apoiar em…" + (n.nome ? " " + n.nome : "")).slice(0, 300), ops: x.concat(w.ops) };
if (!q.editarLote(y)) { f("Apoiar em…: o editor recusou a mudança."); return { ok: false, erro: "recusado" }; }
var z = { ok: true };
var A = this._presos(this.estado(), this._ids), B = s.filter(function (F) { return A.indexOf(F) < 0; });
var C = w.ops.filter(function (F) { return F.op === "trecho"; }).length;
var D = [n.texto + " — Ctrl+Z desfaz"];
if (C) D.push(C + (C === 1 ? " tubo ajustado" : " tubos ajustados") + " (" + w.esticados + " esticaram para absorver o desnível, " + w.deslocados + " andaram com a peça" + (w.acessorios ? ", " + w.acessorios + (w.acessorios === 1 ? " registro junto" : " registros juntos") : "") + ")");
if (n.avisos.length) D.push(n.avisos.join("; "));
if (B.length) D.push(B.length === 1 ? "1 tubo ligado à peça ficou onde estava" : B.length + " tubos ligados à peça ficaram onde estavam");
if (B.length) D[D.length - 1] += ": refaça com o Traçar automaticamente (TA) — o Hidro acusa a ligação até lá";
var E = D.join(" · ") + ".";
f(E); if (n.avisos.length || B.length) g(E, "aviso");
this._ultimo = { ok: true, dy: n.pl.dy, cota: n.r.cota, texto: E, avisos: n.avisos.slice(), tubosParaTras: B, tubosAjustados: C, rede: { esticados: w.esticados, deslocados: w.deslocados, acessorios: w.acessorios }, inclinado: n.r.inclinado, uid: n.uid, ids: this._ids.slice() };
this._desarmar();
return this._ultimo;
},
_armar: function () {
var k = this, l = a, m = b().apoiarCanvas();
this._on = true; this._down = null; this._hoverUid = null;
try { if (a.BIM && a.BIM._apoiando) a.BIM._apoiando(true); } catch (n) {}
this._fn = {
down: function (n) {
if (n.button !== 0 || n.target !== m) return;
try { var o = b(); if (o && o.medidaAtiva && o.medidaAtiva()) { k.cancelar(); return; } } catch (p) {}
k._down = { x: n.clientX, y: n.clientY, id: n.pointerId };
n.stopPropagation(); n.preventDefault();
},
up: function (n) {
var o = k._down; if (!o || n.button !== 0 || n.pointerId !== o.id) return;
k._down = null; n.stopPropagation(); n.preventDefault();
var p = n.clientX - o.x, q = n.clientY - o.y;
if (p * p + q * q > h * h) return;
k._clique(n);
},
move: function (n) {
if (n.target !== m) { k._esconderRot(); return; }
var o = Date.now(); if (o - k._tPrev < i) { k._seguirRot(n); return; }
k._tPrev = o; k._previa(n);
},
dbl: function (n) { if (n.target === m) { n.stopPropagation(); n.preventDefault(); } },
tecla: function (n) {
if (n.key !== "Escape") return;
var o = n.target || {}; if (/^(INPUT|TEXTAREA|SELECT)$/.test(o.tagName || "") || o.isContentEditable) return;
n.preventDefault(); n.stopPropagation(); k.cancelar();
}
};
l.addEventListener("pointerdown", this._fn.down, true);
l.addEventListener("pointerup", this._fn.up, true);
l.addEventListener("pointermove", this._fn.move, true);
l.addEventListener("dblclick", this._fn.dbl, true);
l.addEventListener("keydown", this._fn.tecla, true);
try { m.style.cursor = "crosshair"; } catch (n) {}
},
_desarmar: function () {
var k = a, l = this._fn, m = null;
try { m = b() && b().apoiarCanvas ? b().apoiarCanvas() : null; } catch (n) {}
if (l) {
k.removeEventListener("pointerdown", l.down, true); k.removeEventListener("pointerup", l.up, true); k.removeEventListener("pointermove", l.move, true);
k.removeEventListener("dblclick", l.dbl, true); k.removeEventListener("keydown", l.tecla, true);
}
this._fn = null; this._on = false; this._passo = null; this._down = null; this._hoverUid = null;
try { if (a.BIM && a.BIM._apoiando) a.BIM._apoiando(false); } catch (n) {}
try { if (b() && b().apoiarLimpar) b().apoiarLimpar(); } catch (n) {}
this._esconderRot();
try { if (m) m.style.cursor = ""; } catch (n) {}
},
cancelar: function () {
if (!this._on) return false;
this._desarmar(); f("Apoiar em…: nada mudou."); return true;
},
_clique: function (k) {
var l = b();
if (this._passo === "peca") {
var m = l.pontoNaTela ? l.pontoNaTela(k.clientX, k.clientY) : null;
if (!m || !m.uid) { f("Apoiar em…: clique sobre a peça que vai subir ou descer."); return; }
if (!/^edit:/.test(m.uid)) { f("Apoiar em…: só as peças criadas no OrçaPRO se movem (esta é do IFC importado)."); g("Esta peça é do IFC importado e não se move aqui.", "aviso"); return; }
var n = m.uid.replace(/^edit:/, "");
try { l.selecionar([m.uid], "trocar"); } catch (o) {}
this._escolher([n]);
return;
}
if (this._passo === "apoio") this.aplicar(k.clientX, k.clientY, k);
},
_previa: function (k) {
if (this._passo !== "apoio") { this._esconderRot(); return; }
var l = b(), m;
try { m = this.avaliar(k.clientX, k.clientY); } catch (n) { m = { ok: false, erro: "" }; }
if (m.ok) {
l.apoiarDy(m.pl.dy);
this._rotulo(k, m.texto + (m.avisos.length ? "\n" + m.avisos[0] : ""), false);
} else {
l.apoiarDy(NaN);
this._rotulo(k, m.ja ? m.erro : (m.vazio ? "" : m.erro), true);
}
},
_rotulo: function (k, l, m) {
if (!l) { this._esconderRot(); return; }
var n = a.document; if (!n || !n.body) return;
if (!this._rot) {
this._rot = n.createElement("div"); this._rot.setAttribute("data-bapo", "rotulo");
this._rot.style.cssText = "position:fixed;z-index:70;pointer-events:none;background:#0b3b5c;color:#fff;font:600 12px/1.35 sans-serif;padding:4px 8px;border-radius:4px;box-shadow:0 1px 4px rgba(0,0,0,.35);white-space:pre;max-width:360px";
n.body.appendChild(this._rot);
}
this._rot.textContent = l; this._rot.style.background = m ? "#8a1c1c" : "#0b3b5c"; this._rot.style.display = "block";
this._seguirRot(k);
},
_seguirRot: function (k) { if (this._rot && this._rot.style.display !== "none") { this._rot.style.left = (k.clientX + 16) + "px"; this._rot.style.top = (k.clientY + 18) + "px"; } },
_esconderRot: function () { if (this._rot) this._rot.style.display = "none"; },
registrar: function (k, l) {
var m = this;
k.apoiar = function () { return m.iniciar(); };
try { var n = a.BimPrecisao; if (n) { n.ATALHOS_CMD = n.ATALHOS_CMD || {}; if (!n.ATALHOS_CMD.AE) n.ATALHOS_CMD.AE = "apoiar"; } } catch (o) {}
return true;
}
};
a.BimApoiarUI = j;
if (typeof module !== "undefined" && module.exports) module.exports = j;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
