/*RA:a5138b11742f7ccedcef0069b235370e:f5fc74a7fa24eda53c52d64c4e88a0d5*/
(function (a) {
"use strict";
function b() { return a.TesteModulo || null; }
function c() { return a.BimDisciplinas || null; }
function d(h) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(h); } catch (i) { } }
function e(h) { try { if (a.UI && a.UI.toast) a.UI.toast(h, "erro", 9000); } catch (i) { } }
var f = { metalica: "Metálica & Mecânica", marcenaria: "Carpintaria & Marcenaria" };
var g = {
NOMES: f,
ultima: null,
estado: function (h) {
var i = b(), j = "", k = "fora";
try { j = i && i.idDisciplina ? i.idDisciplina(h) : ""; } catch (m) { j = ""; }
try { k = j && i && i.estado ? i.estado(j) : "fora"; } catch (m) { k = "fora"; }
if (k === "vencido" || k === "pausado") return { ok: false, motivo: k, modulo: j };
var l = false;
try { l = !!(c() && c().trancada && c().trancada(h)); } catch (m) { l = false; }
if (l) return { ok: false, motivo: "sem-licenca", modulo: j };
return { ok: true, motivo: k === "teste" ? "teste-1h" : "liberado", modulo: j };
},
guarda: function (h, i) {
var j = this.estado(h);
this.ultima = { disc: h, acao: String(i || ""), motivo: j.motivo, modulo: j.modulo, ok: j.ok, em: Date.now() };
if (j.ok) {
if (j.motivo === "teste-1h") { try { if (b() && b().tocar) b().tocar(j.modulo); } catch (k) { } }
return true;
}
this.recusar(j, h, i);
return false;
},
disciplinasDoComando: function (h, i) {
var j = c(), k = null, l = i || "";
if (!l) { try { l = b() && b()._abaDe ? b()._abaDe(h) : ""; } catch (m) { l = ""; } }
try { k = j && j.disciplinasDe ? j.disciplinasDe(h, l) : null; } catch (m) { k = null; }
return Object.prototype.toString.call(k) === "[object Array]" ? k : [];
},
guardaComando: function (h, i) {
i = i || {};
var j = this.disciplinasDoComando(h, i.aba), k = this;
var l = j.filter(function (q) { return Object.prototype.hasOwnProperty.call(f, q); });
if (!l.length) return true;
var m = j.some(function (q) {
if (Object.prototype.hasOwnProperty.call(f, q)) return k.estado(q).ok;
try { return !(c() && c().trancada && c().trancada(q)); } catch (r) { return true; }
});
if (m) return true;
var n = i.rotulo ? "usar “" + String(i.rotulo).replace(/\s+/g, " ") + "”" : "usar este comando";
if (i.mostrar === false) {
var o = this.estado(l[0]);
this.ultima = { disc: l[0], acao: n, motivo: o.motivo, modulo: o.modulo, ok: false, em: Date.now(), cmd: h };
return false;
}
var p = this.guarda(l[0], n);
if (this.ultima) this.ultima.cmd = h;
return p;
},
mensagem: function (h, i, j) {
var k = f[i] || String(i || ""), l = j ? " para " + j : "";
if (h.motivo === "pausado") return "O teste de 1 hora de " + k + " está pausado: conecte à internet para continuar" + l + ".";
if (h.motivo === "vencido") return "O teste de 1 hora de " + k + " terminou. O que você fez continua salvo e visível; compre o módulo" + l + ".";
return k + " não está liberado nesta conta: contrate o módulo (NativBIM)" + l + ".";
},
recusar: function (h, i, j) {
var k = this.mensagem(h, i, j), l = false;
d(k);
if (h.modulo && (h.motivo === "vencido" || h.motivo === "pausado")) {
try { if (a.TesteModuloUI && a.TesteModuloUI.oferta) { a.TesteModuloUI.oferta(h.modulo, k); l = true; } } catch (m) { }
} else {
try { if (a.Modela && a.Modela.oferta) a.Modela.oferta(i); } catch (m) { }
}
if (!l) e(k);
return k;
}
};
a.LicencaFuncao = g;
if (typeof module !== "undefined" && module.exports) module.exports = g;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
