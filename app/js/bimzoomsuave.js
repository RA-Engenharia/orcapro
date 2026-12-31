/*RA:8f399437ab40e46f095411fb6069846e:3fa6778f60f539b71ae99a275f95a4d3*/
(function (a) {
"use strict";
var b = {
TAU_MS: 45,
EPS: 1.5e-3,
MAX_PX: 300,
px: function (d, e) {
var f = +(d && d.deltaY) || 0, g = d && d.deltaMode;
if (g === 1) f *= 33; else if (g === 2) f *= (+e > 0 ? +e : 400);
return Math.max(-b.MAX_PX, Math.min(b.MAX_PX, f));
},
logFator: function (d, e, f) {
var g = +e > 1 ? +e : 1.15;
return b.px(d, f) * Math.log(g) / 100;
},
animador: function (d) { return new c(d || {}); }
};
function c(d) { this.o = d; this.movs = []; this._ag = false; this._ult = null; this.quadros = 0; }
c.prototype.somar = function (d) {
if (!d || !isFinite(d.resto) || d.resto === 0) return;
this.movs.push(d);
this._agendar();
};
c.prototype.ativo = function () { return this.movs.length > 0; };
c.prototype.falta = function (d) {
var e = 0; this.movs.forEach(function (f) { if (!d || d(f)) e += f.resto; }); return e;
};
c.prototype.cancelar = function () { this.movs = []; this._ult = null; };
c.prototype.concluir = function () {
if (!this.movs.length) return 0;
var d = this.movs, e = 0; this.movs = []; this._ult = null;
for (var f = 0; f < d.length; f++) { var g = d[f], h = g.resto; g.resto = 0; if (!h) continue; try { if (this.o.aplicar) this.o.aplicar(h, g); } catch (i) {} e++; }
try { if (e && this.o.fim) this.o.fim(); } catch (i) {}
return e;
};
c.prototype._agendar = function () {
if (this._ag || !this.movs.length) return;
var d = this; this._ag = true;
var e = this.o.quadro || function (f) { return setTimeout(f, 16); };
e(function () { d._ag = false; d.passo(); });
};
c.prototype.passo = function () {
if (!this.movs.length) { this._ult = null; return 0; }
var d = this.o.agora ? this.o.agora() : Date.now();
if (this._ult != null && d - this._ult < 2) { this._agendar(); return 0; }
var e =this._ult == null ? 16 : Math.max(1, Math.min(64, d - this._ult));
this._ult = d;
var f = 1 - Math.exp(-e / b.TAU_MS), g = b.EPS, h = [], i = 0;
for (var j = 0; j < this.movs.length; j++) {
var k = this.movs[j], l = Math.abs(k.resto) <= g ? k.resto : k.resto * f;
k.resto -= l;
if (Math.abs(k.resto) <= g) { l += k.resto; k.resto = 0; }
try { if (this.o.aplicar) this.o.aplicar(l, k); } catch (m) { k.resto = 0; }
i++;
if (k.resto !== 0) h.push(k);
}
this.movs = h;
try { if (i && this.o.fim) this.o.fim(); } catch (m) {}
this.quadros++;
if (this.movs.length) this._agendar(); else this._ult = null;
return i;
};
b.Animador = c;
a.BimZoomSuave = b;
if (typeof module !== "undefined" && module.exports) module.exports = b;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
