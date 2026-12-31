/*RA:5d42a2348359b43550d634a4c4d1d6ef:33fc9af61a04fc5f23054a444cd111ad*/
(function (a) {
"use strict";
var b = "NativBIM", c = { app: b, criador: "Rogério Souza" };
function d(m) { return m == null ? "" : String(m).replace(/\s+/g, " ").trim().slice(0, 120); }
function e(m) { return { app: d(m && m.app), criador: d(m && m.criador) }; }
function f(m) { return !!m && (m._origem === "ra" || (!m._origem && !m.importada && /^(hid|ra|clim|marc|orc|ele|inc|acs)-/.test(d(m.id)))); }
function g(m) {
var n, o = m && m.autoria;
if (f(m)) return { app: c.app, criador: c.criador, original: null };
if (o && typeof o === "object" && (o.criador || o.app)) { n = e(o); n.original = o.original && (o.original.criador || o.original.app) ? e(o.original) : null; return n; }
if (m && (m._origem === "importada" || m.importada)) return { app: "", criador: "", original: null };
return { app: b, criador: "", original: null };
}
function h(m) {
if (!m || (!m.app && !m.criador)) return "Criador não informado no arquivo";
var n = m.app ? "Criada no " + m.app + (m.criador ? ". Criador: " + m.criador : "") : "Criador: " + m.criador;
return n + (m.original && m.original.criador ? ". Original de " + m.original.criador : "");
}
function i(m, n) { if (!m.autoria || !(m.autoria.criador || m.autoria.app)) m.autoria = { app: b, criador: d(n) }; return m; }
function j(m, n, o) {
var p = g(n), q = p.original && p.original.criador ? p.original : (p.criador || p.app) ? { app: p.app, criador: p.criador } : null;
m.autoria = { app: b, criador: d(o) }; if (q) m.autoria.original = q;
return m;
}
function k(m, n, o) {
var p = g(n); if (p.app || p.criador) { m.autoria = { app: p.app, criador: p.criador }; if (p.original) m.autoria.original = p.original; }
return p.criador || (p.app ? d(o) : "");
}
var l = { VERSAO: 1, APP: b, FABRICA: c, de: g, deFabrica: f, texto: h, aoDuplicar: j, carimbarNova: i, paraArquivo: k };
a.FamAutoria = l;
if (typeof module !== "undefined" && module.exports) module.exports = l;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
