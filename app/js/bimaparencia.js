/*RA:2118506f5ec98d1a9e4b487a4d228323:f7760620a76d875f251853734da79975*/
(function (a) {
"use strict";
var b = "orcapro:bim:telarevit", c = 96 / 25.4, d = 12, e = 1.75, f = 0.3, g = 0.9;
function h() { try { return !!(a.BimTwinmotion && a.BimTwinmotion.liberado && a.BimTwinmotion.liberado()); } catch (s) { return false; } }
function i() {
if (!h()) return false;
try { return a.localStorage.getItem(b) !== "0"; } catch (s) { return true; }
}
function j(s, t, u, v) {
var w = v > 0 ? v : 1, x = t > 0 ? t * c : (+s > 0 ? +s : 1), y = x * (u > 0 ? u : c) / c;
return Math.max(x / c >= 0.35 && y > x * 0.2 ? 2 : 1, Math.round(Math.min(d, y) * w)) / w;
}
function k(s) {
if (!s || !i()) return s;
var t = {}; Object.keys(s).forEach(function (u) { t[u] = s[u]; });
t.afastaCota = e; t.penaCotaMm = f; t.penaTiqueMm = g; return t;
}
function l(s) { return i() ? 0x003bbd : s; }
function m() { return a.BimShell && a.BimShell._raiz; }
function n() {
var s = m(), t = i(); if (!s) return false;
if (t) s.setAttribute("data-rv-tela-revit", "1"); else s.removeAttribute("data-rv-tela-revit");
try { if (a.BimRibbon && a.BimRibbon.comando("tela-revit")) a.BimRibbon.setAtivo("tela-revit", t); } catch (u) {}
return t;
}
function o() {
n();
try { var s = a.Bim2D; if (s && s._cache) Object.keys(s._cache).forEach(function (t) { s.redesenhar(t, false); }); } catch (t) {}
try { a.BimShell.pintarFita(); } catch (t) {}
}
function p(s) {
var t = s == null ? !i() : !!s;
try { if (t) a.localStorage.removeItem(b); else a.localStorage.setItem(b, "0"); } catch (u) {}
o(); return i();
}
function q(s) {
var t = a.BimRibbon; if (!t || !s) return false;
if (!h()) {
if (!q._espera && a.BimTwinmotion && a.BimTwinmotion.conferirLiberado) {
q._espera = true;
a.BimTwinmotion.conferirLiberado().then(function (u) { q._espera = false; if (u && q(s)) { try { a.BimCmd.registrar("tela-revit", s["tela-revit"]); } catch (v) {} o(); } });
}
return false;
}
t.acrescentar("vista", "Vista", "Janelas", [{ id: "tela-revit", rotulo: "Tela padrão\nRevit", icone: "tema", grande: true, tipo: "alterna",
dica: "A área de desenho como no Revit: linhas em preto, parede sem miolo cinza, espessura pela pena e pelo zoom, cota em Arial 3 mm. Só na tela: a folha, o PDF e o DXF não mudam." }]);
s["tela-revit"] = function () {
var u = p(); try { a.BimShell.status(u ? "Tela padrão Revit ligada." : "Tela padrão Revit desligada: a aparência do NativBIM voltou."); } catch (v) {}
return true;
};
n(); return true;
}
var r = { liberada: h, ligada: i, larguraPx: j, vestirVista: k, corSelecao3d: l, marcar: n, alternar: p, registrar: q };
a.BimAparencia = r;
if (typeof module !== "undefined" && module.exports) module.exports = r;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
