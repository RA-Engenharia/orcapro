/*RA:363655b7556291ffdacdf99037954af4:f4d1cf2b061be0b24769dc6b3b6c3d33*/
(function (a) {
"use strict";
var b = { porta: 1, janela: 1 };
var c = /^d2p-[\w\-]{1,80}$/, d = /^[A-Za-z0-9_:]{1,60}$/;
function e(g, h, i, j, k) {
if (!g || g.op !== "familia" || g.id == null || !b[h]) return null;
if (!c.test(String(i || ""))) return null;
var l = {}; l[String(g.id)] = d.test(String(j || "")) ? String(j) : "ALL_MODEL_MARK";
return { op: "lote", id: String(k || ("marca-" + g.id)), origem: "modelar", pedido: (h === "porta" ? "Porta" : "Janela") + " com identificador",
ops: [g, { op: "identificar", vista: String(i), alvos: l }] };
}
var f = {
lote: e,
catArmada: function () {
var g = a.BimPlantaModelar, h = g && g.api ? g.api() : null, i = null;
try { i = h && h.traco ? h.traco() : null; } catch (l) { i = null; }
var j = i && i.famSel ? i.famSel.famId : null; if (!j) return null;
var k = this._categoria(j);
return b[k] && !this.naPlanta(this._plantaDaVez()) ? k : null;
},
naPlanta: function (g) { var h = a.Bim2D; try { return !!(g && g.id && h && h._marcaEsqLigada && h._marcaEsqLigada(g)); } catch (i) { return false; } },
_plantaDaVez: function () {
var g = null, h = a.Gestao, i = a.Bim2D, j = null;
try { g = this._plantaAberta(); } catch (k) { g = null; }
if (g) return g;
try { j = h && h._d2PlantaDeTrabalho ? h._d2PlantaDeTrabalho() : null; return j && i && i.def ? i.def(j.id) || j : j; } catch (k) { return null; }
},
_categoria: function (g) {
try { var h = a.BimFavoritosUI; if (h && h.categoriaFamilia) return h.categoriaFamilia(g); } catch (i) {}
return "";
},
ligado: function () { try { var g = a.BimBarraOpcoes; return !(g && g.cfg && g.cfg("familia").marcar === false); } catch (h) { return true; } },
aoColocar: function (g, h, i) {
var j = h && b[h.categoria] ? h.categoria : this._categoria(g && g.famId);
if (!b[j] || !this.ligado()) return null;
var k = a.BimAnot, l = k && k.P5UI, m = k && k.P5;
if (!l || !m || !l.ativoP5 || !l.ativoP5()) return null;
var n = null; try { n = this._plantaAberta() || this._plantaDoNivel(i); } catch (p) { n = null; }
if (!n || !n.id || this.naPlanta(n)) return null;
var o = m.CATS && m.CATS[j] ? m.CATS[j].param : "ALL_MODEL_MARK";
return e(g, j, n.id, o, "marca-" + g.id + "-" + Date.now().toString(36));
},
_plantaDoNivel: function (g) {
var h = a.Bim2D; if (!g || !h || !h.niveis || !h.idPlanta || !h.def) return null;
var i = []; try { i = h.niveis() || []; } catch (o) { i = []; }
var j = null, k = g.nivelId != null ? String(g.nivelId) : "";
if (k) j = i.filter(function (o) { return o && String(o.id) === k; })[0] || null;
if (!j) {
var l = Number(g.cy) - Number(g.altura) / 2;
if (!isFinite(l)) return null;
i.forEach(function (o) { if (o && isFinite(+o.y) && +o.y <= l + 0.05 && (!j || +o.y > +j.y)) j = o; });
}
if (!j) return null;
var m = h.idPlanta(j.id), n = null; try { n = h.def(m); } catch (o) { n = null; }
return n && n.id ? n : (c.test(m) ? { id: m } : null);
},
_plantaAberta: function () {
var g = a.Gestao, h = a.Bim2D, i = null;
try { i = g && g._bimVxEst ? g._bimVxEst().ativa : null; } catch (j) { i = null; }
return i && /^d2p-/.test(i) && h && h.def ? h.def(i) : null;
}
};
a.BimMarcaAuto = f;
if (typeof module !== "undefined" && module.exports) module.exports = f;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
