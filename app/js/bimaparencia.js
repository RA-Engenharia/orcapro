/*RA:876edd0b2f9cf5da8e45936f6a16675e:d1545d0e66aacdde2067792a5be51faa*/
(function (a) {
"use strict";
var b = "orcapro:bim:telarevit", c = 96 / 25.4, d = 12, e = 0.6, f = 1.75, g = 0.3, h = 0.9;
function i() { try { return !!(a.BimTwinmotion && a.BimTwinmotion.liberado && a.BimTwinmotion.liberado()); } catch (v) { return false; } }
function j() {
if (!i()) return false;
try { return a.localStorage.getItem(b) !== "0"; } catch (v) { return true; }
}
function k(v, w, x, y) {
var z = y > 0 ? y : 1, A = w > 0 ? w * c : (+v > 0 ? +v : 1), B = A * (x > 0 ? x : c) / c;
return Math.max(A / c >= 0.35 && B > A * e ? 2 : 1, Math.round(Math.min(d, B) * z)) / z;
}
function l(v, w, x) {
if (!v || v.length < 2) return ""; var y = Infinity; v.forEach(function (A, B) { if (B % 2) y = Math.min(y, A); }); if (!(y > 0)) return "";
var z = Math.max(w > 0 ? w : c, ((x > 0 ? x : 1) + 2) / y);
return v.map(function (A) { return Math.round(Math.max(1, A * z) * 100) / 100; }).join(" ");
}
function m(v) {
if (!v || !j()) return v;
var w = {}; Object.keys(v).forEach(function (x) { w[x] = v[x]; });
w.revit = 1;
w.afastaCota = f; w.penaCotaMm = g; w.penaTiqueMm = h; return w;
}
function n(v, w) {
if (!v || !w || !(w.afastaCota > 0) || !v.ra || v.estilo !== "Linear") return v;
var x = {}; Object.keys(v).forEach(function (y) { x[y] = v[y]; });
x.semMilhar = true; x.deslocTexto = w.afastaCota; x.penaMm = w.penaCotaMm; x.penaMarcaMm = w.penaTiqueMm;
if (v.id === "linear-ponto") {
x.texto = +w.textoCota > 0 ? +w.textoCota : 3; x.tamMarca = 3; x.extLinha = 3; x.extChamada = 3; x.intervalo = 2;
x.marca = w.marcaCota || "obliquo"; x.unidade = w.unidade || "m"; x.casas = w.casas != null ? +w.casas : 2;
}
return x;
}
function o(v) { return j() ? 0x003bbd : v; }
function p() { return a.BimShell && a.BimShell._raiz; }
function q() {
var v = p(), w = j(); if (!v) return false;
if (w) v.setAttribute("data-rv-tela-revit", "1"); else v.removeAttribute("data-rv-tela-revit");
try { if (a.BimRibbon && a.BimRibbon.comando("tela-revit")) a.BimRibbon.setAtivo("tela-revit", w); } catch (x) {}
return w;
}
function r() {
q();
try { var v = a.Bim2D; if (v && v._cache) Object.keys(v._cache).forEach(function (x) { v.redesenhar(x, false); }); } catch (x) {}
try { var w = a.BimFolhaUI; if (w && w._repintarTodas) w._repintarTodas(); } catch (x) {}
try { a.BimShell.pintarFita(); } catch (x) {}
}
function s(v) {
var w = v == null ? !j() : !!v;
try { if (w) a.localStorage.removeItem(b); else a.localStorage.setItem(b, "0"); } catch (x) {}
r(); return j();
}
function t(v) {
var w = a.BimRibbon; if (!w || !v) return false;
if (!i()) {
if (!t._espera && a.BimTwinmotion && a.BimTwinmotion.conferirLiberado) {
t._espera = true;
a.BimTwinmotion.conferirLiberado().then(function (x) { t._espera = false; if (x && t(v)) { try { a.BimCmd.registrar("tela-revit", v["tela-revit"]); } catch (y) {} r(); } });
}
return false;
}
w.acrescentar("vista", "Vista", "Janelas", [{ id: "tela-revit", rotulo: "Tela padrão\nRevit", icone: "tema", grande: true, tipo: "alterna",
dica: "A área de desenho como no Revit: linhas em preto, parede sem miolo cinza, espessura pela pena e pelo zoom, cota em Arial 3 mm. A folha, o PDF e o DXF saem do mesmo jeito." }]);
v["tela-revit"] = function () {
var x = s(); try { a.BimShell.status(x ? "Tela padrão Revit ligada." : "Tela padrão Revit desligada: a aparência do NativBIM voltou."); } catch (y) {}
return true;
};
q(); return true;
}
var u = { liberada: i, ligada: j, larguraPx: k, vestirVista: m, tipoCota: n, tracoPx: l, corSelecao3d: o, marcar: q, alternar: s, registrar: t };
a.BimAparencia = u;
if (typeof module !== "undefined" && module.exports) module.exports = u;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
