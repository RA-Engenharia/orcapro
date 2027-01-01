/*RA:af22cbf40e3a0451324eba3a0818f9e1:600bb4dee40b7f69d69689aefd6fde88*/
(function (a) {
"use strict";
var b = "orcapro:bim:telarevit", c = 96 / 25.4, d = 12, e = 1.75, f = 0.3, g = 0.9;
function h() { try { return !!(a.BimTwinmotion && a.BimTwinmotion.liberado && a.BimTwinmotion.liberado()); } catch (t) { return false; } }
function i() {
if (!h()) return false;
try { return a.localStorage.getItem(b) !== "0"; } catch (t) { return true; }
}
function j(t, u, v, w) {
var x = w > 0 ? w : 1, y = u > 0 ? u * c : (+t > 0 ? +t : 1), z = y * (v > 0 ? v : c) / c;
return Math.max(y / c >= 0.35 && z > y * 0.2 ? 2 : 1, Math.round(Math.min(d, z) * x)) / x;
}
function k(t, u, v) {
if (!t || t.length < 2) return ""; var w = Infinity; t.forEach(function (y, z) { if (z % 2) w = Math.min(w, y); }); if (!(w > 0)) return "";
var x = Math.max(u > 0 ? u : c, ((v > 0 ? v : 1) + 2) / w);
return t.map(function (y) { return Math.round(Math.max(1, y * x) * 100) / 100; }).join(" ");
}
function l(t) {
if (!t || !i()) return t;
var u = {}; Object.keys(t).forEach(function (v) { u[v] = t[v]; });
u.afastaCota = e; u.penaCotaMm = f; u.penaTiqueMm = g; return u;
}
function m(t) { return i() ? 0x003bbd : t; }
function n() { return a.BimShell && a.BimShell._raiz; }
function o() {
var t = n(), u = i(); if (!t) return false;
if (u) t.setAttribute("data-rv-tela-revit", "1"); else t.removeAttribute("data-rv-tela-revit");
try { if (a.BimRibbon && a.BimRibbon.comando("tela-revit")) a.BimRibbon.setAtivo("tela-revit", u); } catch (v) {}
return u;
}
function p() {
o();
try { var t = a.Bim2D; if (t && t._cache) Object.keys(t._cache).forEach(function (u) { t.redesenhar(u, false); }); } catch (u) {}
try { a.BimShell.pintarFita(); } catch (u) {}
}
function q(t) {
var u = t == null ? !i() : !!t;
try { if (u) a.localStorage.removeItem(b); else a.localStorage.setItem(b, "0"); } catch (v) {}
p(); return i();
}
function r(t) {
var u = a.BimRibbon; if (!u || !t) return false;
if (!h()) {
if (!r._espera && a.BimTwinmotion && a.BimTwinmotion.conferirLiberado) {
r._espera = true;
a.BimTwinmotion.conferirLiberado().then(function (v) { r._espera = false; if (v && r(t)) { try { a.BimCmd.registrar("tela-revit", t["tela-revit"]); } catch (w) {} p(); } });
}
return false;
}
u.acrescentar("vista", "Vista", "Janelas", [{ id: "tela-revit", rotulo: "Tela padrão\nRevit", icone: "tema", grande: true, tipo: "alterna",
dica: "A área de desenho como no Revit: linhas em preto, parede sem miolo cinza, espessura pela pena e pelo zoom, cota em Arial 3 mm. Só na tela: a folha, o PDF e o DXF não mudam." }]);
t["tela-revit"] = function () {
var v = q(); try { a.BimShell.status(v ? "Tela padrão Revit ligada." : "Tela padrão Revit desligada: a aparência do NativBIM voltou."); } catch (w) {}
return true;
};
o(); return true;
}
var s = { liberada: h, ligada: i, larguraPx: j, vestirVista: l, tracoPx: k, corSelecao3d: m, marcar: o, alternar: q, registrar: r };
a.BimAparencia = s;
if (typeof module !== "undefined" && module.exports) module.exports = s;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
