/*RA:0d811cbc094b580ecce45767cfe85faf:d4ee274b9cc98291d08c5e4f879020fe*/
(function (a) {
"use strict";
function b() { return a.BimFavoritos || null; }
function c() { return a.BIM || null; }
function d(g) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(g); } catch (h) {} }
function e(g) { try { var h = a.BimRibbon && a.BimRibbon.comando(g); return h ? String(h.rotulo || g).split("\n").join(" ") : g; } catch (i) { return g; } }
var f = {
_fonte: null, _pend: null, _talvez: null, _instalado: false,
_estado: function () { var g = c(); try { var h = g && g.editarEstado ? g.editarEstado() : null; return h ? h.estado : null; } catch (i) { return null; } },
_elemento: function (g) {
var h = this._estado(), i = String(g); if (!h) return null;
var j = (h.caixas || []).concat(h.familias || []);
for (var k = 0; k < j.length; k++) if (j[k] && String(j[k].id) === i) return j[k];
return null;
},
_deps: function () {
var g = c();
return {
categoriaFamilia: function (h) { var i = a.BimFavoritosUI; return i && i.categoriaFamilia ? i.categoriaFamilia(h) : ""; },
tipoParedeExiste: function (h) { var i = a.AlvTipos; return !!(i && i.TIPOS && i.TIPOS[h]); },
tipoLajeExiste: function (h) { var i = a.BimArq; return !!(i && i.TIPOS_LAJE && i.TIPOS_LAJE.some(function (j) { return j.id === h; })); },
peitoril: function (h, i, j) {
if (!g || !g.familiaAvaliar) return null;
var k = g.familiaAbertura ? g.familiaAbertura(h) : null, l = g.familiaAvaliar(h, i, j || {});
var m = (k && k.peitoril) || "Peitoril", n = l && l.valores ? +l.valores[m] : NaN;
return isFinite(n) ? n : null;
}
};
},
receitaDe: function (g) { var h = b(), i = this._elemento(g); return h && i ? h.receitaDoElemento(i, this._deps()) : null; },
tracando: function () {
try {
var g = a.BimPlantaModelar, h = g && g.api ? g.api() : null, i = h && h.traco ? h.traco() : null;
if (i && (i.p1 || (i.pts && i.pts.length) || (i.vol && i.vol.length))) return true;
var j = a.BimBarraOpcoes; if (j && j.ferramenta && j.ferramenta() === "inst") return true;
if (a.document && a.document.querySelector('[data-ct="concluir"]')) return true;
var k = a.BIM, l = k && k.precisao ? k.precisao() : null, m = l && l.ferramenta ? l.ferramenta() : null;
if (m === "mover" || m === "copiar" || m === "girar" || m === "espelhar") return true;
if (k && k.multiCopia && k.multiCopia()) return true;
if (a.BimSelecao && a.BimSelecao.multiCopia && a.BimSelecao.multiCopia()) return true;
} catch (n) {}
return false;
},
captar: function (g) {
var h = this.receitaDe(g); if (!h) return false;
var i = a.BimFavoritosUI, j = b();
this._fonte = { id: String(g), r: h };
var k = !!(i && i.aplicar && i.aplicar(h));
var l = j ? j.nome(h, i && i.deps ? i.deps() : {}) : "";
d("Conta-gotas: " + e(h.ferr) + " armada com " + l + ". Clique para colocar; Ctrl+Alt+clique noutra peça da mesma categoria aplica este tipo nela.");
return k;
},
aplicarEm: function (g) {
var h = this._fonte, i = a.BimPrecisao, j = c();
if (!h) { d("Conta-gotas: primeiro capte um tipo com Alt+clique numa peça; depois Ctrl+Alt+clique aplica nas outras."); return false; }
if (!this._elemento(h.id)) { this._fonte = null; d("Conta-gotas: a peça de onde o tipo foi captado não existe mais. Capte de novo com Alt+clique."); return false; }
if (!i || !i.opCorresponderTipo || !j || !j.editarLote) return false;
var k = i.opCorresponderTipo(this._estado(), h.id, String(g), function (n) { return (n || "l") + Date.now().toString(36); });
if (!k || k.erro || !k.op) { d("Conta-gotas: " + ((k && k.erro) || "não deu para aplicar.")); return false; }
var l = k.op.op === "lote" ? k.op : { op: "lote", id: "cg-" + Date.now().toString(36), origem: "contagotas", pedido: "Conta-gotas: aplicar o tipo", ops: [k.op] };
l.origem = "contagotas";
var m = !!j.editarLote(l);
d(m ? "Conta-gotas: tipo aplicado (Ctrl+Z desfaz). Ctrl+Alt+clique em outra peça aplica de novo." : "Conta-gotas: o editor recusou a mudança.");
return m;
},
_agir: function (g, h) {
if (g === "captar") return this.captar(h) || !!this._fonte;
if (g === "aplicar") { this.aplicarEm(h); return true; }
return false;
},
_serve: function (g, h) { return g === "aplicar" ? !!this._elemento(h) : !!this.receitaDe(h); },
down2d: function (g, h, i) {
var j = b(), k = a.BimSelecao; if (!j || !k || !k.pecaEm || !i) return false;
if (h && h.target && h.target.closest && h.target.closest("[data-sl-alca]")) return false;
var l = j.gesto(h, { tracando: this.tracando() }); if (!l) return false;
var m = null; try { m = k.pecaEm(g, i); } catch (o) { m = null; }
if (!m || !/^edit:/.test(m)) return false;
var n = String(m).replace(/^edit:/, "");
if (!this._serve(l, n)) return false;
if (this._esperar(l, n, h)) return false;
this._engolir(h);
this._agir(l, n);
return true;
},
_down3d: function (g) {
var h = b(), i = c(); if (!h || !i || !i.pegarEm) return;
var j = h.gesto(g, { tracando: this.tracando() }); if (!j) return;
var k = null; try { k = i.pegarEm(g.clientX, g.clientY, g.target); } catch (l) { k = null; }
if (!k || k.parte || k.mid !== "edit") return;
if (!this._serve(j, k.id)) return;
if (this._esperar(j, k.id, g)) return;
g.preventDefault(); g.stopImmediatePropagation();
this._engolir(g);
this._agir(j, k.id);
},
ANDOU: 4,
_esperar: function (g, h, i) {
var j = c(), k = []; this._talvez = null; if (g !== "captar") return false;
try { k = (j && j.selecao ? j.selecao().uids : []) || []; } catch (l) { k = []; }
if (k.map(String).indexOf("edit:" + h) < 0) return false;
this._talvez = { id: h, ptr: i.pointerId, x: i.clientX, y: i.clientY, andou: false }; return true;
},
_moveu: function (g) { var h = this._talvez; if (h && g.pointerId === h.ptr && Math.max(Math.abs(g.clientX - h.x), Math.abs(g.clientY - h.y)) > this.ANDOU) h.andou = true; },
_decidir: function (g) {
var h = this._talvez, i = this; if (!h || g.pointerId !== h.ptr) return; this._moveu(g); this._talvez = null;
if (!h.andou && g.type === "pointerup" && g.altKey) setTimeout(function () { try { i.captar(h.id); } catch (j) {} }, 0);
},
_engolir: function (g) { this._pend = { id: g.pointerId, t: Date.now() }; },
_soltar: function (g) {
var h = this._pend; if (!h) return;
if (Date.now() - h.t > 4000) { this._pend = null; return; }
if (g.type === "pointerup" && g.pointerId !== h.id) return;
g.preventDefault(); g.stopImmediatePropagation();
if (g.type === "click") this._pend = null;
else { var i = this; h.solto = true; setTimeout(function () { if (i._pend === h) i._pend = null; }, 350); }
},
instalar: function () {
if (this._instalado || !a.addEventListener) return false;
this._instalado = true;
var g = this;
a.addEventListener("pointerdown", function (h) { try { g._down3d(h); } catch (i) {} }, true);
a.addEventListener("pointermove", function (h) { if (g._talvez) g._moveu(h); }, true);
a.addEventListener("pointercancel", function () { g._talvez = null; }, true);
a.addEventListener("pointerup", function (h) { g._decidir(h); g._soltar(h); }, true);
a.addEventListener("click", function (h) { g._soltar(h); }, true);
a.addEventListener("dblclick", function (h) { if (g._pend) { h.preventDefault(); h.stopImmediatePropagation(); } }, true);
return true;
},
fonte: function () { return this._fonte ? { id: this._fonte.id, r: JSON.parse(JSON.stringify(this._fonte.r)) } : null; }
};
a.BimContaGotas = f;
if (typeof module !== "undefined" && module.exports) module.exports = f;
try { if (typeof window !== "undefined" && window.document) f.instalar(); } catch (g) {}
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
