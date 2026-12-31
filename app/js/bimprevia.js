/*RA:33a5d776f52127335febc2a16608259e:c1a42a7471e034c76316a575f543bdf7*/
(function (a) {
"use strict";
var b = "orcapro:tela:bim-modelador:v1";
var c = "orcapro:tela:bim-modelador:off";
var d = "orcapro:tela:bim-hidro:off";
var e = "orcapro:tela:bim-rendervivo:on";
try {
var f = (a.location && a.location.search) || "";
if (/[?&]previa=[^&]*modelador-desligar/i.test(f)) a.localStorage.setItem(c, "1");
else if (/[?&]previa=[^&]*modelador(?!-desligar)/i.test(f)) a.localStorage.removeItem(c);
if (/[?&]previa=[^&]*hidro-desligar/i.test(f)) a.localStorage.setItem(d, "1");
else if (/[?&]previa=[^&]*hidro(?!-desligar)/i.test(f)) a.localStorage.removeItem(d);
if (/[?&]previa=[^&]*rendervivo-desligar/i.test(f)) a.localStorage.removeItem(e);
else if (/[?&]previa=[^&]*rendervivo(?!-desligar)/i.test(f)) a.localStorage.setItem(e, "1");
} catch (h) {}
var g = {
CHAVE: b,
OFF: c,
_aparelho: function () {
try {
if (a.localStorage.getItem(c) === "1") return false;
var h = JSON.parse(a.localStorage.getItem(b) || "null");
return !(h && h.modelador === false);
} catch (i) { return true; }
},
_modela: function () { return (a.Modela && typeof a.Modela.status === "function") ? a.Modela : null; },
_marm: function () { try { var h = a.MarmModulo; return !!(h && h.liberado && h.liberado()); } catch (i) { return false; } },
modelador: function () {
if (!g._aparelho()) return false;
var h = g._modela(); if (!h) return true;
try { var i = h.status(); return !!i.liberado || !!i.visivel1h || g._marm(); } catch (j) { return true; }
},
entornoColocado: function () { try { return g.modelador() && !!(a.BimPegarEntorno && a.BimPegarEntorno.tem()); } catch (h) { return false; } },
HIDRO_OFF: d,
VIVO: e,
renderVivo: function () { try { return a.localStorage.getItem(e) === "1"; } catch (h) { return false; } },
hidro: function () {
if (!g.modelador()) return false;
try { return a.localStorage.getItem(d) !== "1"; } catch (h) { return true; }
},
ativos: function () { try { return !!(a.Gestao && a.Gestao._atvLigado && a.Gestao._atvLigado()); } catch (h) { return false; } },
disciplina: function (h) {
if (!g._aparelho()) return false;
if (h === "marmoraria" && a.MarmModulo) return g._marm();
var i = g._modela(); if (!i) return true;
try { return !!i.tem(h); } catch (j) { return true; }
}
};
a.BimPrevia = g;
if (typeof module !== "undefined" && module.exports) module.exports = g;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
